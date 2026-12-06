using ForgePixel.Api.Data;
using ForgePixel.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ForgePixel.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BannersController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<List<TopBannerEntity>>> GetAll()
    {
        var items = await db.TopBanners.OrderBy(b => b.Id).ToListAsync();
        return Ok(items);
    }

    [HttpPost]
    public async Task<ActionResult<TopBannerEntity>> Create([FromBody] UpsertBannerRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Message))
            return BadRequest(new { message = "Mesaj zorunludur." });

        var entity = new TopBannerEntity
        {
            Id = $"banner-{DateTimeOffset.UtcNow.ToUnixTimeMilliseconds()}",
            Message = request.Message.Trim(),
            Href = string.IsNullOrWhiteSpace(request.Href) ? "/announcements" : request.Href.Trim(),
            Active = request.Active ?? true
        };

        db.TopBanners.Add(entity);
        await db.SaveChangesAsync();
        return Created($"/api/banners/{entity.Id}", entity);
    }

    [HttpPut("{id}")]
    public async Task<ActionResult<TopBannerEntity>> Update(string id, [FromBody] UpsertBannerRequest request)
    {
        var item = await db.TopBanners.FindAsync(id);
        if (item is null) return NotFound();

        if (!string.IsNullOrWhiteSpace(request.Message))
            item.Message = request.Message.Trim();
        if (!string.IsNullOrWhiteSpace(request.Href))
            item.Href = request.Href.Trim();
        if (request.Active.HasValue)
            item.Active = request.Active.Value;

        await db.SaveChangesAsync();
        return Ok(item);
    }

    [HttpPatch("{id}/toggle")]
    public async Task<ActionResult<TopBannerEntity>> Toggle(string id)
    {
        var item = await db.TopBanners.FindAsync(id);
        if (item is null) return NotFound();
        item.Active = !item.Active;
        await db.SaveChangesAsync();
        return Ok(item);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(string id)
    {
        var item = await db.TopBanners.FindAsync(id);
        if (item is null) return NotFound();
        db.TopBanners.Remove(item);
        await db.SaveChangesAsync();
        return NoContent();
    }
}
