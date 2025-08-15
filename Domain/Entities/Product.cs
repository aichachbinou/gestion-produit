using Domain.Common;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain.Entities
{
    public class Product : Entity
    {
        
        public int Reference { get; set; }
        public string Name { get; set; }
        public string Brand { get; set; }
        public string Description { get; set; }
        public string Volume { get; set; }
        public string Price { get; set; }
        public string Genre { get; set; }
        public string Stock { get; set; }
        public string Category { get; set; }
    }
}
