using ApiAI.Data;
using ApiAI.Models;
using Microsoft.EntityFrameworkCore;

namespace ApiAI.Repositories
{
    public class CarRepository : Repository<Car>, ICarRepository
    {
        public CarRepository(RentCarsDbContext context) : base(context)
        {
        }

        public async Task<IEnumerable<Car>> GetAllWithCategoryAsync()
        {
            return await _dbSet
                .Include(c => c.CarCategory)
                .ToListAsync();
        }

        public async Task<Car?> GetByIdWithCategoryAsync(int id)
        {
            return await _dbSet
                .Include(c => c.CarCategory)
                .FirstOrDefaultAsync(c => c.Id == id);
        }
    }
}
