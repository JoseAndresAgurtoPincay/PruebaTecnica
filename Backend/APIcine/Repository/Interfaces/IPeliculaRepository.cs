using APIcine.Model.Entities;

namespace APIcine.Repository.Interfaces
{
    public interface IPeliculaRepository
    {
        Task<IEnumerable<pelicula>> ObtenerTodasLasPeliculasAsync();
        Task<pelicula?> ObtenerPeliculaPorIdAsync(int id);
        Task<IEnumerable<pelicula>> ObtenerPeliculasPorNombreAsync(string nombre);
        Task<IEnumerable<pelicula>> ObtenerPeliculasPorFechaDeEstrenoAsync(DateTime fecha);
        Task<bool> AgregarPeliculaAsync(pelicula pelicula);
        Task<bool> ActualizarPeliculaAsync(pelicula pelicula);
        Task<bool> EliminarLogicamentePeliculaAsync(int id);
    }
}
