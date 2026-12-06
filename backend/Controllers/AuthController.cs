using Microsoft.AspNetCore.Mvc;

namespace ForgePixel.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    public record LoginRequest(string Email, string Password);

    [HttpPost("login")]
    public IActionResult Login([FromBody] LoginRequest request)
    {
        var email = request.Email.Trim().ToLowerInvariant();
        var password = request.Password.Trim();

        if (email == "admin@forgepixel.io" && password == "admin123")
        {
            return Ok(new
            {
                id = "user-admin",
                slug = "omer-kocman",
                name = "Ömer Koçman",
                email = "admin@forgepixel.io",
                role = "admin",
                avatarUrl = "/assets/images/avatar/avatar-25.webp",
                bio = "3D çevre tasarımı, modüler sahneler ve oyun içi arayüz sistemleri geliştiriyorum.",
                interests = new[] { "3D Modelleme", "Çevre Tasarımı", "PBR Doku & Materyal", "UI / UX Tasarımı", "Seviye Tasarımı" }
            });
        }

        if (email == "dev@forgepixel.io" && password == "dev123")
        {
            return Ok(new
            {
                id = "user-dev",
                slug = "selin-yilmaz",
                name = "Selin Yılmaz",
                email = "dev@forgepixel.io",
                role = "developer",
                avatarUrl = "/assets/images/avatar/avatar-2.webp",
                bio = "Shader, görsel efekt ve stilize 2D/VFX paketleri üzerine çalışıyorum.",
                interests = new[] { "VFX & Parçacık", "Shader & Materyal", "2D Sanat", "Teknik Sanat", "Indie Geliştirme" }
            });
        }

        return Unauthorized(new { message = "E-posta veya şifre hatalı." });
    }
}
