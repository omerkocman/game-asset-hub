using ForgePixel.Api.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ForgePixel.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class StatsController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetPlatformStats()
    {
        var assets = await db.Assets.ToListAsync();
        var totalAssets = assets.Count;
        var totalDownloads = assets.Sum(a => a.DownloadCount);
        var activeCreators = assets.Select(a => a.AuthorSlug).Distinct().Count();
        var totalAnnouncements = await db.Announcements.CountAsync();
        var totalMessages = await db.ContactMessages.CountAsync();

        var result = new
        {
            summaryMetrics = new object[]
            {
                new
                {
                    id = "total-assets",
                    title = "Toplam Dijital Asset",
                    total = totalAssets,
                    percent = 14.2,
                    color = "primary",
                    iconPath = "/assets/icons/glass/ic-glass-bag.svg",
                    categories = new[] { "Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu" },
                    series = new[] { 3, 4, 4, 5, 6, 6, 7, totalAssets }
                },
                new
                {
                    id = "active-devs",
                    title = "Aktif Üretici",
                    total = activeCreators,
                    percent = 9.8,
                    color = "secondary",
                    iconPath = "/assets/icons/glass/ic-glass-users.svg",
                    categories = new[] { "Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu" },
                    series = new[] { 2, 2, 3, 3, 4, 4, 5, activeCreators }
                },
                new
                {
                    id = "total-downloads",
                    title = "Toplam İndirme",
                    total = totalDownloads,
                    percent = 21.5,
                    color = "warning",
                    iconPath = "/assets/icons/glass/ic-glass-buy.svg",
                    categories = new[] { "Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu" },
                    series = new[]
                    {
                        (int)(totalDownloads * 0.45),
                        (int)(totalDownloads * 0.52),
                        (int)(totalDownloads * 0.60),
                        (int)(totalDownloads * 0.68),
                        (int)(totalDownloads * 0.76),
                        (int)(totalDownloads * 0.84),
                        (int)(totalDownloads * 0.92),
                        totalDownloads
                    }
                },
                new
                {
                    id = "activity-count",
                    title = "Duyuru & Mesaj",
                    total = totalAnnouncements + totalMessages,
                    percent = 6.4,
                    color = "error",
                    iconPath = "/assets/icons/glass/ic-glass-message.svg",
                    categories = new[] { "Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu" },
                    series = new[] { 2, 3, 3, 4, 5, 5, 6, totalAnnouncements + totalMessages }
                }
            },
            categoryDistribution = new object[]
            {
                new { label = "3D", value = assets.Count(a => a.Category == "3d-models") },
                new { label = "2D", value = assets.Count(a => a.Category == "2d-ui") },
                new { label = "Sounds", value = assets.Count(a => a.Category == "audio") },
                new { label = "VFX", value = assets.Count(a => a.Category == "vfx-shaders") }
            },
            monthlyDownloads = new
            {
                categories = new[] { "Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara" },
                series = new object[]
                {
                    new { name = "Ücretsiz Paketler", data = new[] { 4200, 4800, 5100, 5900, 6400, 7100, 7800, 8200, 8600, 9100, 9800, 10600 } },
                    new { name = "Ticari Paketler", data = new[] { 2100, 2450, 2900, 3150, 3600, 4050, 4400, 4950, 5300, 5850, 6400, 7150 } }
                }
            },
            engineAdoption = new
            {
                categories = new[] { "Unity", "Unreal Engine", "Godot", "Blender", "FMOD / Wwise" },
                series = new object[]
                {
                    new { name = "2025", data = new[] { 480, 390, 210, 310, 140 } },
                    new { name = "2026", data = new[] { 640, 530, 385, 420, 215 } }
                }
            },
            qualityMetrics = new
            {
                categories = new[] { "Optimizasyon", "Dokümantasyon", "Motor Uyumu", "Güncelleme", "Lisans Netliği", "Destek" },
                series = new object[]
                {
                    new { name = "3D Modeller", data = new[] { 92, 85, 95, 88, 96, 90 } },
                    new { name = "2D & UI Kitleri", data = new[] { 96, 90, 92, 86, 98, 92 } },
                    new { name = "Ses & VFX", data = new[] { 89, 84, 90, 91, 95, 88 } }
                }
            }
        };

        return Ok(result);
    }
}
