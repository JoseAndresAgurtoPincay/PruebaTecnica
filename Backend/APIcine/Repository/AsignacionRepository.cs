using APIcine.Model.Context;
using APIcine.Model.Entities;
using APIcine.Repository.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace APIcine.Repository
{
    public class AsignacionRepository : IAsignacionRepository
    {
        private readonly CinemaContext _context;

        public AsignacionRepository(CinemaContext context)
        {
            _context = context;
        }

        public async Task<bool> AsignarPeliculaAsync(pelicula_salacine asignacion)
        {
            await _context.pelicula_salacines.AddAsync(asignacion);
            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<IEnumerable<pelicula_salacine>> ObtenerAsignacionesAsync()
        {
            return await _context.pelicula_salacines
                .Include(ps => ps.id_peliculaNavigation)
                .Include(ps => ps.id_sala_cineNavigation)
                .ToListAsync();
        }
    }
}
