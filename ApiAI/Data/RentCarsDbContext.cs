using ApiAI.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace ApiAI.Data
{
    public class RentCarsDbContext : IdentityDbContext<IdentityUser>
    {
        public RentCarsDbContext(DbContextOptions<RentCarsDbContext> options)
            : base(options)
        {
        }

        public DbSet<Car> Cars { get; set; }
        public DbSet<CarCategory> CarCategories { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Car>()
                .HasOne(c => c.CarCategory)
                .WithMany(cc => cc.Cars)
                .HasForeignKey(c => c.CarCategoryId)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}
