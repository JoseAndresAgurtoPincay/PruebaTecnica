using APIcine.Model.Entities;

namespace APIcine.Repository.Interfaces
{
    public interface ISalaCineRepository
    {
        Task<IEnumerable<sala_cine>> ObtenerTodasLasSalasAsync();
        Task<sala_cine?> ObtenerSalaPorIdAsync(int id);
        Task<bool> AgregarSalaAsync(sala_cine sala);
        Task<bool> ActualizarSalaAsync(sala_cine sala);
        Task<bool> EliminarSalaAsync(int id);
        Task<string> ObtenerEstadoSalaPorNombreAsync(string nombre);
    }
}
