using System.ComponentModel.DataAnnotations;

namespace ApiAI.DTOs
{
    public class CarDto
    {
        public int Id { get; set; }
        public string Model { get; set; } = string.Empty;
        public string PlateNumber { get; set; } = string.Empty;
        public int CarCategoryId { get; set; }
        public string? CarCategoryName { get; set; }
    }

    public class CreateCarDto
    {
        [Required]
        [MaxLength(100)]
        public string Model { get; set; } = string.Empty;

        [Required]
        [MaxLength(50)]
        public string PlateNumber { get; set; } = string.Empty;

        [Required]
        public int CarCategoryId { get; set; }
    }

    public class UpdateCarDto
    {
        [Required]
        [MaxLength(100)]
        public string Model { get; set; } = string.Empty;

        [Required]
        [MaxLength(50)]
        public string PlateNumber { get; set; } = string.Empty;

        [Required]
        public int CarCategoryId { get; set; }
    }
}
