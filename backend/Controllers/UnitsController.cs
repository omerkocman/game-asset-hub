using ForgePixel.Api.Data;
using ForgePixel.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ForgePixel.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UnitsController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<List<UnitDto>>> GetAll()
    {
        var items = await db.Units.OrderBy(u => u.Id).ToListAsync();
        return Ok(items.Select(u => u.ToDto()).ToList());
    }

    [HttpGet("{slug}")]
    public async Task<ActionResult<UnitDto>> GetBySlug(string slug)
    {
        var unit = await db.Units.FirstOrDefaultAsync(u => u.Slug == slug || u.Id == slug);
        if (unit is null) return NotFound(new { message = "Birim bulunamadı." });
        return Ok(unit.ToDto());
    }
}
