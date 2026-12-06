using Microsoft.AspNetCore.Mvc;

namespace ForgePixel.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UploadsController(IWebHostEnvironment env) : ControllerBase
{
    [HttpPost]
    [RequestSizeLimit(52_428_800)]
    public async Task<IActionResult> Upload([FromForm] IFormFile file)
    {
        if (file is null || file.Length == 0)
            return BadRequest(new { message = "Geçerli bir dosya seçilmedi." });

        var uploadsDir = Path.Combine(env.WebRootPath ?? Path.Combine(env.ContentRootPath, "wwwroot"), "uploads");
        Directory.CreateDirectory(uploadsDir);

        var ext = Path.GetExtension(file.FileName).ToLowerInvariant();
        var savedName = $"file-{DateTimeOffset.UtcNow.ToUnixTimeMilliseconds()}-{Guid.NewGuid():N}{ext}";
        var fullPath = Path.Combine(uploadsDir, savedName);

        await using (var fs = new FileStream(fullPath, FileMode.Create))
        {
            await file.CopyToAsync(fs);
        }

        var url = $"{Request.Scheme}://{Request.Host}/uploads/{savedName}";
        var fileType = ext == ".pdf" ? "pdf" : ext is ".doc" or ".docx" ? "word" : "image";

        return Ok(new
        {
            url,
            fileName = file.FileName,
            fileSizeKb = Math.Max(1, (int)Math.Round(file.Length / 1024.0)),
            fileType
        });
    }
}
