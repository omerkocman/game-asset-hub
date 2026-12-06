using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json;

namespace ForgePixel.Api.Models;

public class AssetEntity
{
    [Key]
    public string Id { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string ShortDescription { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string Category { get; set; } = "3d-models";
    public string SubCategory { get; set; } = "environments";
    public double Price { get; set; }
    public string Currency { get; set; } = "TRY";
    public string EngineCompatibilityJson { get; set; } = "[]";
    public string FileFormatsJson { get; set; } = "[]";
    public double FileSizeMb { get; set; }
    public string LicenseType { get; set; } = "Ticari";
    public string FeaturesJson { get; set; } = "[]";
    public string ThumbnailUrl { get; set; } = string.Empty;
    public string GalleryUrlsJson { get; set; } = "[]";
    public bool Featured { get; set; }
    public bool Spotlight { get; set; }
    public int DownloadCount { get; set; }
    public string AuthorName { get; set; } = string.Empty;
    public string AuthorSlug { get; set; } = string.Empty;
    public string? AuthorAvatarUrl { get; set; }
    public string CreatedAt { get; set; } = DateTime.UtcNow.ToString("O");

    public AssetDto ToDto() => new(
        Id,
        Slug,
        Title,
        ShortDescription,
        Description,
        Category,
        SubCategory,
        Price,
        Currency,
        JsonHelper.DeserializeList(EngineCompatibilityJson),
        JsonHelper.DeserializeList(FileFormatsJson),
        FileSizeMb,
        LicenseType,
        JsonHelper.DeserializeList(FeaturesJson),
        ThumbnailUrl,
        JsonHelper.DeserializeList(GalleryUrlsJson),
        Featured,
        Spotlight,
        DownloadCount,
        AuthorName,
        AuthorSlug,
        AuthorAvatarUrl,
        CreatedAt
    );
}

public record AssetDto(
    string Id,
    string Slug,
    string Title,
    string ShortDescription,
    string Description,
    string Category,
    string SubCategory,
    double Price,
    string Currency,
    List<string> EngineCompatibility,
    List<string> FileFormats,
    double FileSizeMb,
    string LicenseType,
    List<string> Features,
    string ThumbnailUrl,
    List<string> GalleryUrls,
    bool Featured,
    bool Spotlight,
    int DownloadCount,
    string AuthorName,
    string AuthorSlug,
    string? AuthorAvatarUrl,
    string CreatedAt
);

public class CreateAssetRequest
{
    public string Title { get; set; } = string.Empty;
    public string ShortDescription { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string Category { get; set; } = "3d-models";
    public string? SubCategory { get; set; }
    public double Price { get; set; }
    public string? Currency { get; set; }
    public List<string>? EngineCompatibility { get; set; }
    public List<string>? FileFormats { get; set; }
    public double FileSizeMb { get; set; }
    public string LicenseType { get; set; } = "Ticari";
    public List<string>? Features { get; set; }
    public string ThumbnailUrl { get; set; } = string.Empty;
    public List<string>? GalleryUrls { get; set; }
    public bool Featured { get; set; }
    public bool Spotlight { get; set; }
    public string AuthorName { get; set; } = "Ömer Koçman";
    public string? AuthorSlug { get; set; }
    public string? AuthorAvatarUrl { get; set; }
}

public class AnnouncementEntity
{
    [Key]
    public string Id { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Summary { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public string Category { get; set; } = "Duyuru";
    public string CoverUrl { get; set; } = string.Empty;
    public string PublishedAt { get; set; } = DateTime.UtcNow.ToString("O");
    public bool IsPinned { get; set; }
    public List<AttachmentEntity> Attachments { get; set; } = [];

    public AnnouncementDto ToDto() => new(
        Id,
        Title,
        Summary,
        Content,
        Category,
        CoverUrl,
        PublishedAt,
        IsPinned,
        Attachments.Select(a => a.ToDto()).ToList()
    );
}

public class AttachmentEntity
{
    [Key]
    public string Id { get; set; } = string.Empty;
    public string AnnouncementId { get; set; } = string.Empty;

    [ForeignKey(nameof(AnnouncementId))]
    public AnnouncementEntity? Announcement { get; set; }

    public string FileName { get; set; } = string.Empty;
    public string FileType { get; set; } = "pdf";
    public int FileSizeKb { get; set; }
    public string Url { get; set; } = string.Empty;

    public AttachmentDto ToDto() => new(Id, FileName, FileType, FileSizeKb, Url);
}

public record AttachmentDto(string Id, string FileName, string FileType, int FileSizeKb, string Url);

public record AnnouncementDto(
    string Id,
    string Title,
    string Summary,
    string Content,
    string Category,
    string CoverUrl,
    string PublishedAt,
    bool IsPinned,
    List<AttachmentDto> Attachments
);

public class UnitEntity
{
    [Key]
    public string Id { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string ShortDescription { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string ResponsibilitiesJson { get; set; } = "[]";
    public string ToolsJson { get; set; } = "[]";
    public string LeadName { get; set; } = string.Empty;
    public string ContactEmail { get; set; } = string.Empty;
    public string CoverUrl { get; set; } = string.Empty;

    public UnitDto ToDto() => new(
        Id,
        Slug,
        Name,
        ShortDescription,
        Description,
        JsonHelper.DeserializeList(ResponsibilitiesJson),
        JsonHelper.DeserializeList(ToolsJson),
        LeadName,
        ContactEmail,
        CoverUrl
    );
}

public record UnitDto(
    string Id,
    string Slug,
    string Name,
    string ShortDescription,
    string Description,
    List<string> Responsibilities,
    List<string> Tools,
    string LeadName,
    string ContactEmail,
    string CoverUrl
);

public class ContactMessageEntity
{
    [Key]
    public string Id { get; set; } = string.Empty;
    public string Subject { get; set; } = string.Empty;
    public string SenderName { get; set; } = string.Empty;
    public string SenderEmail { get; set; } = string.Empty;
    public string Type { get; set; } = "Öneri";
    public string Message { get; set; } = string.Empty;
    public string RecipientEmail { get; set; } = "destek@forgepixel.io";
    public string Status { get; set; } = "Yeni";
    public string? ReplyText { get; set; }
    public string? RepliedAt { get; set; }
    public string CreatedAt { get; set; } = DateTime.UtcNow.ToString("O");
}

public class CreateContactRequest
{
    public string Subject { get; set; } = string.Empty;
    public string SenderName { get; set; } = string.Empty;
    public string SenderEmail { get; set; } = string.Empty;
    public string Type { get; set; } = "Öneri";
    public string Message { get; set; } = string.Empty;
}

public class UpdateContactStatusRequest
{
    public string Status { get; set; } = "İncelendi";
}

public class ReplyContactRequest
{
    public string ReplyText { get; set; } = string.Empty;
}

public class TopBannerEntity
{
    [Key]
    public string Id { get; set; } = string.Empty;
    public string Message { get; set; } = string.Empty;
    public string Href { get; set; } = "/announcements";
    public bool Active { get; set; } = true;
}

public class UpsertBannerRequest
{
    public string Message { get; set; } = string.Empty;
    public string? Href { get; set; }
    public bool? Active { get; set; }
}

public static class JsonHelper
{
    public static string SerializeList(IEnumerable<string>? list) =>
        JsonSerializer.Serialize(list?.ToList() ?? []);

    public static List<string> DeserializeList(string? json)
    {
        if (string.IsNullOrWhiteSpace(json)) return [];
        try
        {
            return JsonSerializer.Deserialize<List<string>>(json) ?? [];
        }
        catch
        {
            return [];
        }
    }
}
