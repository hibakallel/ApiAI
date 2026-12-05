using ApiAI.Data;
using ApiAI.Models;

namespace ApiAI.Repositories
{
    public class CarCategoryRepository : Repository<CarCategory>, ICarCategoryRepository
    {
        public CarCategoryRepository(RentCarsDbContext context) : base(context)
        {
        }
    }
}
