using ForgePixel.Api.Data;
using ForgePixel.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ForgePixel.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AnnouncementsController(AppDbContext db, IWebHostEnvironment env) : ControllerBase
{
    public class CreateAnnouncementForm
    {
        public string Title { get; set; } = string.Empty;
        public string? Summary { get; set; }
        public string Content { get; set; } = string.Empty;
        public string Category { get; set; } = "Duyuru";
        public string? CoverUrl { get; set; }
        public bool IsPinned { get; set; }
        public IFormFile? CoverFile { get; set; }
        public List<IFormFile>? Files { get; set; }
    }

    [HttpGet]
    public async Task<ActionResult<List<AnnouncementDto>>> GetAll([FromQuery] int? limit = null)
    {
        var query = db.Announcements
            .Include(a => a.Attachments)
            .OrderByDescending(a => a.PublishedAt)
            .AsQueryable();

        if (limit is > 0)
            query = query.Take(limit.Value);

        var items = await query.ToListAsync();
        return Ok(items.Select(a => a.ToDto()).ToList());
    }

    [HttpPost]
    [RequestSizeLimit(52_428_800)]
    public async Task<ActionResult<AnnouncementDto>> Create([FromForm] CreateAnnouncementForm form)
    {
        if (string.IsNullOrWhiteSpace(form.Title) || string.IsNullOrWhiteSpace(form.Content))
            return BadRequest(new { message = "Duyuru başlığı ve içeriği zorunludur." });

        var uploadsDir = Path.Combine(env.WebRootPath ?? Path.Combine(env.ContentRootPath, "wwwroot"), "uploads");
        Directory.CreateDirectory(uploadsDir);

        var baseUrl = $"{Request.Scheme}://{Request.Host}";
        var timestamp = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();

        var coverUrl = string.IsNullOrWhiteSpace(form.CoverUrl)
            ? "/assets/images/game-assets/fantasy-kingdom-3d.jpg"
            : form.CoverUrl.Trim();

        if (form.CoverFile is { Length: > 0 })
        {
            var ext = Path.GetExtension(form.CoverFile.FileName);
            var savedCoverName = $"cover-{timestamp}-{Guid.NewGuid():N}{ext}";
            var coverPath = Path.Combine(uploadsDir, savedCoverName);
            await using var fs = new FileStream(coverPath, FileMode.Create);
            await form.CoverFile.CopyToAsync(fs);
            coverUrl = $"{baseUrl}/uploads/{savedCoverName}";
        }

        var annId = $"ann-{timestamp}";
        var attachments = new List<AttachmentEntity>();

        if (form.Files is { Count: > 0 })
        {
            var idx = 0;
            foreach (var file in form.Files)
            {
                if (file.Length <= 0) continue;
                var ext = Path.GetExtension(file.FileName).ToLowerInvariant();
                var fileType = DetectFileType(ext, file.ContentType);
                var safeName = $"att-{timestamp}-{idx}-{Guid.NewGuid():N}{ext}";
                var fullPath = Path.Combine(uploadsDir, safeName);

                await using (var fs = new FileStream(fullPath, FileMode.Create))
                {
                    await file.CopyToAsync(fs);
                }

                attachments.Add(new AttachmentEntity
                {
                    Id = $"att-{timestamp}-{idx}",
                    AnnouncementId = annId,
                    FileName = file.FileName,
                    FileType = fileType,
                    FileSizeKb = Math.Max(1, (int)Math.Round(file.Length / 1024.0)),
                    Url = $"{baseUrl}/uploads/{safeName}"
                });
                idx++;
            }
        }

        var entity = new AnnouncementEntity
        {
            Id = annId,
            Title = form.Title.Trim(),
            Summary = string.IsNullOrWhiteSpace(form.Summary)
                ? form.Content.Trim()[..Math.Min(120, form.Content.Trim().Length)]
                : form.Summary.Trim(),
            Content = form.Content.Trim(),
            Category = string.IsNullOrWhiteSpace(form.Category) ? "Duyuru" : form.Category,
            CoverUrl = coverUrl,
            PublishedAt = DateTime.UtcNow.ToString("O"),
            IsPinned = form.IsPinned,
            Attachments = attachments
        };

        db.Announcements.Add(entity);
        await db.SaveChangesAsync();

        return Created($"/api/announcements/{entity.Id}", entity.ToDto());
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(string id)
    {
        var item = await db.Announcements
            .Include(a => a.Attachments)
            .FirstOrDefaultAsync(a => a.Id == id);

        if (item is null) return NotFound();

        db.Announcements.Remove(item);
        await db.SaveChangesAsync();
        return NoContent();
    }

    private static string DetectFileType(string ext, string? contentType)
    {
        if (ext == ".pdf" || string.Equals(contentType, "application/pdf", StringComparison.OrdinalIgnoreCase))
            return "pdf";
        if (ext is ".doc" or ".docx")
            return "word";
        return "image";
    }
}
