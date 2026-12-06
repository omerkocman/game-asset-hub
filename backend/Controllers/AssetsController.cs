using System.Text.RegularExpressions;
using ForgePixel.Api.Data;
using ForgePixel.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ForgePixel.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AssetsController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<List<AssetDto>>> GetAll(
        [FromQuery] string? category = null,
        [FromQuery] bool? featured = null,
        [FromQuery] string? authorSlug = null)
    {
        var query = db.Assets.AsQueryable();

        if (!string.IsNullOrWhiteSpace(category))
            query = query.Where(a => a.Category == category);

        if (featured.HasValue)
            query = query.Where(a => a.Featured == featured.Value);

        if (!string.IsNullOrWhiteSpace(authorSlug))
            query = query.Where(a => a.AuthorSlug == authorSlug);

        var items = await query
            .OrderByDescending(a => a.CreatedAt)
            .ToListAsync();

        return Ok(items.Select(a => a.ToDto()).ToList());
    }

    [HttpGet("{idOrSlug}")]
    public async Task<ActionResult<AssetDto>> GetByIdOrSlug(string idOrSlug)
    {
        var item = await db.Assets.FirstOrDefaultAsync(a => a.Id == idOrSlug || a.Slug == idOrSlug);
        if (item is null) return NotFound(new { message = "Asset bulunamadı." });
        return Ok(item.ToDto());
    }

    [HttpPost]
    public async Task<ActionResult<AssetDto>> Create([FromBody] CreateAssetRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Title))
            return BadRequest(new { message = "Asset başlığı zorunludur." });

        var timestamp = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
        var slugBase = CreateSlug(request.Title);
        var thumb = string.IsNullOrWhiteSpace(request.ThumbnailUrl)
            ? "/assets/images/game-assets/fantasy-kingdom-3d.jpg"
            : request.ThumbnailUrl.Trim();

        var gallery = request.GalleryUrls is { Count: > 0 }
            ? request.GalleryUrls
            : [thumb];

        var entity = new AssetEntity
        {
            Id = $"asset-{timestamp}",
            Slug = $"{slugBase}-{timestamp.ToString()[^4..]}",
            Title = request.Title.Trim(),
            ShortDescription = request.ShortDescription.Trim(),
            Description = string.IsNullOrWhiteSpace(request.Description)
                ? request.ShortDescription.Trim()
                : request.Description.Trim(),
            Category = string.IsNullOrWhiteSpace(request.Category) ? "3d-models" : request.Category,
            SubCategory = string.IsNullOrWhiteSpace(request.SubCategory) ? "environments" : request.SubCategory,
            Price = request.Price,
            Currency = string.IsNullOrWhiteSpace(request.Currency) ? "TRY" : request.Currency,
            EngineCompatibilityJson = JsonHelper.SerializeList(
                request.EngineCompatibility is { Count: > 0 } ? request.EngineCompatibility : ["Unity"]),
            FileFormatsJson = JsonHelper.SerializeList(
                request.FileFormats is { Count: > 0 } ? request.FileFormats : [".zip"]),
            FileSizeMb = request.FileSizeMb > 0 ? request.FileSizeMb : 1,
            LicenseType = string.IsNullOrWhiteSpace(request.LicenseType) ? "Ticari" : request.LicenseType,
            FeaturesJson = JsonHelper.SerializeList(
                request.Features is { Count: > 0 } ? request.Features : ["Dijital varlık paketi"]),
            ThumbnailUrl = thumb,
            GalleryUrlsJson = JsonHelper.SerializeList(gallery),
            Featured = request.Featured,
            Spotlight = request.Spotlight,
            DownloadCount = 0,
            AuthorName = string.IsNullOrWhiteSpace(request.AuthorName) ? "Ömer Koçman" : request.AuthorName.Trim(),
            AuthorSlug = string.IsNullOrWhiteSpace(request.AuthorSlug)
                ? CreateSlug(request.AuthorName)
                : request.AuthorSlug.Trim(),
            AuthorAvatarUrl = string.IsNullOrWhiteSpace(request.AuthorAvatarUrl)
                ? "/assets/images/avatar/avatar-25.webp"
                : request.AuthorAvatarUrl,
            CreatedAt = DateTime.UtcNow.ToString("O")
        };

        db.Assets.Add(entity);
        await db.SaveChangesAsync();

        return CreatedAtAction(nameof(GetByIdOrSlug), new { idOrSlug = entity.Slug }, entity.ToDto());
    }

    [HttpPatch("{id}/featured")]
    public async Task<ActionResult<AssetDto>> ToggleFeatured(string id)
    {
        var item = await db.Assets.FindAsync(id);
        if (item is null) return NotFound();
        item.Featured = !item.Featured;
        await db.SaveChangesAsync();
        return Ok(item.ToDto());
    }

    [HttpPatch("{id}/spotlight")]
    public async Task<ActionResult<AssetDto>> ToggleSpotlight(string id)
    {
        var item = await db.Assets.FindAsync(id);
        if (item is null) return NotFound();
        item.Spotlight = !item.Spotlight;
        await db.SaveChangesAsync();
        return Ok(item.ToDto());
    }

    [HttpPost("{id}/download")]
    public async Task<ActionResult<AssetDto>> IncrementDownload(string id)
    {
        var item = await db.Assets.FindAsync(id);
        if (item is null) return NotFound();
        item.DownloadCount += 1;
        await db.SaveChangesAsync();
        return Ok(item.ToDto());
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(string id)
    {
        var item = await db.Assets.FindAsync(id);
        if (item is null) return NotFound();
        db.Assets.Remove(item);
        await db.SaveChangesAsync();
        return NoContent();
    }

    private static string CreateSlug(string text)
    {
        var lower = text.Trim().ToLowerInvariant()
            .Replace('ç', 'c').Replace('ğ', 'g').Replace('ı', 'i')
            .Replace('ö', 'o').Replace('ş', 's').Replace('ü', 'u');
        var clean = Regex.Replace(lower, @"[^a-z0-9\s-]", "");
        return Regex.Replace(clean, @"\s+", "-").Trim('-');
    }
}
