using ApiAI.Models;

namespace ApiAI.Repositories
{
    public interface ICarRepository : IRepository<Car>
    {
        Task<IEnumerable<Car>> GetAllWithCategoryAsync();
        Task<Car?> GetByIdWithCategoryAsync(int id);
    }
}
