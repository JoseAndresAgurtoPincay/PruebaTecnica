using System;
using System.Collections.Generic;

namespace APIcine.Model.Entities;

public partial class pelicula
{
    public int id_pelicula { get; set; }

    public string nombre { get; set; } = null!;

    public int duracion { get; set; }

    public bool estaEliminada { get; set; }

    public virtual ICollection<pelicula_salacine> pelicula_salacines { get; set; } = new List<pelicula_salacine>();
}
