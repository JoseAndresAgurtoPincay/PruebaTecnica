namespace APIcine.Model.DTOs
{
    public class AsignacionCreateDto
    {
        public int IdSalaCine { get; set; }
        public int IdPelicula { get; set; }
        public DateOnly FechaPublicacion { get; set; }
        public DateOnly? FechaFin { get; set; }
    }
}
