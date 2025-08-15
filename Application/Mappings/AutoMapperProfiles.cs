using Application.Features.ProductFeatures.Commands;
using Application.Features.ProductFeatures.Dtos;
using Application.Features.TestFeature.Commands;
using Application.Features.TestFeature.Dtos;
using AutoMapper;
using Domain.Common;
using Domain.Entities;

namespace Application.Mappings
{
    public class AutoMapperProfiles : Profile
    {
        public AutoMapperProfiles()
        {
            // Commands
            CreateMap<AddTestCommandNew, Test>();
            CreateMap<PagedList<Test>, PagedList<TestDTO>>().ReverseMap();

            //Dto
            CreateMap<Test, TestDTO>().ReverseMap();


            // Commands
            CreateMap<AddProductCommandNew, Product>();
            CreateMap<PagedList<Product>, PagedList<ProductDTO>>().ReverseMap();

            //Dto
            CreateMap<Product, ProductDTO>().ReverseMap();

        }
    }
}
