using ApiAI.DTOs;
using ApiAI.Models;
using ApiAI.Repositories;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ApiAI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class CarsController : ControllerBase
    {
        private readonly ICarRepository _carRepository;
        private readonly ICarCategoryRepository _categoryRepository;

        public CarsController(ICarRepository carRepository, ICarCategoryRepository categoryRepository)
        {
            _carRepository = carRepository;
            _categoryRepository = categoryRepository;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<CarDto>>> GetAll()
        {
            var cars = await _carRepository.GetAllWithCategoryAsync();
            var result = cars.Select(c => new CarDto
            {
                Id = c.Id,
                Model = c.Model,
                PlateNumber = c.PlateNumber,
                CarCategoryId = c.CarCategoryId,
                CarCategoryName = c.CarCategory?.Name
            });
            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<CarDto>> GetById(int id)
        {
            var car = await _carRepository.GetByIdWithCategoryAsync(id);
            if (car == null)
            {
                return NotFound();
            }

            return Ok(new CarDto
            {
                Id = car.Id,
                Model = car.Model,
                PlateNumber = car.PlateNumber,
                CarCategoryId = car.CarCategoryId,
                CarCategoryName = car.CarCategory?.Name
            });
        }

        [HttpPost]
        public async Task<ActionResult<CarDto>> Create([FromBody] CreateCarDto dto)
        {
            var category = await _categoryRepository.GetByIdAsync(dto.CarCategoryId);
            if (category == null)
            {
                return BadRequest($"CarCategory with Id {dto.CarCategoryId} does not exist.");
            }

            var car = new Car
            {
                Model = dto.Model,
                PlateNumber = dto.PlateNumber,
                CarCategoryId = dto.CarCategoryId
            };

            var created = await _carRepository.AddAsync(car);

            var result = new CarDto
            {
                Id = created.Id,
                Model = created.Model,
                PlateNumber = created.PlateNumber,
                CarCategoryId = created.CarCategoryId,
                CarCategoryName = category.Name
            };

            return CreatedAtAction(nameof(GetById), new { id = result.Id }, result);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateCarDto dto)
        {
            var existing = await _carRepository.GetByIdAsync(id);
            if (existing == null)
            {
                return NotFound();
            }

            var categoryExists = await _categoryRepository.ExistsAsync(dto.CarCategoryId);
            if (!categoryExists)
            {
                return BadRequest($"CarCategory with Id {dto.CarCategoryId} does not exist.");
            }

            existing.Model = dto.Model;
            existing.PlateNumber = dto.PlateNumber;
            existing.CarCategoryId = dto.CarCategoryId;

            await _carRepository.UpdateAsync(existing);

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var existing = await _carRepository.GetByIdAsync(id);
            if (existing == null)
            {
                return NotFound();
            }

            await _carRepository.DeleteAsync(existing);
            return NoContent();
        }
    }
}
