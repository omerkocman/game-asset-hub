using ForgePixel.Api.Data;
using ForgePixel.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ForgePixel.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ContactController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<List<ContactMessageEntity>>> GetAll()
    {
        var items = await db.ContactMessages
            .OrderByDescending(m => m.CreatedAt)
            .ToListAsync();
        return Ok(items);
    }

    [HttpPost]
    public async Task<ActionResult<ContactMessageEntity>> Create([FromBody] CreateContactRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Subject) || string.IsNullOrWhiteSpace(request.Message))
            return BadRequest(new { message = "Konu ve mesaj alanları zorunludur." });

        var entity = new ContactMessageEntity
        {
            Id = $"msg-{DateTimeOffset.UtcNow.ToUnixTimeMilliseconds()}",
            Subject = request.Subject.Trim(),
            SenderName = request.SenderName.Trim(),
            SenderEmail = request.SenderEmail.Trim(),
            Type = string.IsNullOrWhiteSpace(request.Type) ? "Öneri" : request.Type,
            Message = request.Message.Trim(),
            RecipientEmail = "destek@forgepixel.io",
            Status = "Yeni",
            CreatedAt = DateTime.UtcNow.ToString("O")
        };

        db.ContactMessages.Add(entity);
        await db.SaveChangesAsync();

        return Created($"/api/contact/{entity.Id}", entity);
    }

    [HttpPatch("{id}/status")]
    public async Task<ActionResult<ContactMessageEntity>> UpdateStatus(string id, [FromBody] UpdateContactStatusRequest request)
    {
        var item = await db.ContactMessages.FindAsync(id);
        if (item is null) return NotFound();
        item.Status = request.Status;
        await db.SaveChangesAsync();
        return Ok(item);
    }

    [HttpPost("{id}/reply")]
    public async Task<ActionResult<ContactMessageEntity>> Reply(string id, [FromBody] ReplyContactRequest request)
    {
        var item = await db.ContactMessages.FindAsync(id);
        if (item is null) return NotFound();
        item.ReplyText = request.ReplyText.Trim();
        item.RepliedAt = DateTime.UtcNow.ToString("O");
        item.Status = "Yanıtlandı";
        await db.SaveChangesAsync();
        return Ok(item);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(string id)
    {
        var item = await db.ContactMessages.FindAsync(id);
        if (item is null) return NotFound();
        db.ContactMessages.Remove(item);
        await db.SaveChangesAsync();
        return NoContent();
    }
}
