using APIcine.Model.Entities;

namespace APIcine.Repository.Interfaces
{
    public interface IAsignacionRepository
    {
        Task<bool> AsignarPeliculaAsync(pelicula_salacine asignacion);
        Task<IEnumerable<pelicula_salacine>> ObtenerAsignacionesAsync();
    }
}
