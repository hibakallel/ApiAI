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
    public class CarCategoriesController : ControllerBase
    {
        private readonly ICarCategoryRepository _categoryRepository;

        public CarCategoriesController(ICarCategoryRepository categoryRepository)
        {
            _categoryRepository = categoryRepository;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<CarCategoryDto>>> GetAll()
        {
            var categories = await _categoryRepository.GetAllAsync();
            var result = categories.Select(c => new CarCategoryDto
            {
                Id = c.Id,
                Name = c.Name
            });
            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<CarCategoryDto>> GetById(int id)
        {
            var category = await _categoryRepository.GetByIdAsync(id);
            if (category == null)
            {
                return NotFound();
            }

            return Ok(new CarCategoryDto
            {
                Id = category.Id,
                Name = category.Name
            });
        }

        [HttpPost]
        public async Task<ActionResult<CarCategoryDto>> Create([FromBody] CreateCarCategoryDto dto)
        {
            var category = new CarCategory
            {
                Name = dto.Name
            };

            var created = await _categoryRepository.AddAsync(category);

            var result = new CarCategoryDto
            {
                Id = created.Id,
                Name = created.Name
            };

            return CreatedAtAction(nameof(GetById), new { id = result.Id }, result);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateCarCategoryDto dto)
        {
            var existing = await _categoryRepository.GetByIdAsync(id);
            if (existing == null)
            {
                return NotFound();
            }

            existing.Name = dto.Name;
            await _categoryRepository.UpdateAsync(existing);

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var existing = await _categoryRepository.GetByIdAsync(id);
            if (existing == null)
            {
                return NotFound();
            }

            await _categoryRepository.DeleteAsync(existing);
            return NoContent();
        }
    }
}
