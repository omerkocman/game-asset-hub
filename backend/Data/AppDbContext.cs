using ForgePixel.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace ForgePixel.Api.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<AssetEntity> Assets => Set<AssetEntity>();
    public DbSet<AnnouncementEntity> Announcements => Set<AnnouncementEntity>();
    public DbSet<AttachmentEntity> Attachments => Set<AttachmentEntity>();
    public DbSet<UnitEntity> Units => Set<UnitEntity>();
    public DbSet<ContactMessageEntity> ContactMessages => Set<ContactMessageEntity>();
    public DbSet<TopBannerEntity> TopBanners => Set<TopBannerEntity>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<AnnouncementEntity>()
            .HasMany(a => a.Attachments)
            .WithOne(f => f.Announcement)
            .HasForeignKey(f => f.AnnouncementId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
