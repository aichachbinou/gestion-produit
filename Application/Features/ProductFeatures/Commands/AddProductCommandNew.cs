using Application.Features.ProductFeatures.Dtos;
using Application.Interfaces;
using Application.Setting;
using AutoMapper;
using Domain.Entities;
using MediatR;
using Microsoft.AspNetCore.Http;

namespace Application.Features.ProductFeatures.Commands
{
    public record AddProductCommandNew(
     int reference,
     string name,
     string brand,
     string description,
     string volume,
     string price,
     string genre,
     string stock,
     string category)
        : IRequest<ResponseHttp>
    {
        public class AddProductCommandNewHandler : IRequestHandler<AddProductCommandNew, ResponseHttp>
        {
            private readonly IProductRepository productRepository;
            private readonly IMapper _mapper;

            public AddProductCommandNewHandler(IProductRepository productRepository, IMapper mapper)
            {
                this.productRepository = productRepository;
                _mapper = mapper;
            }

            public async Task<ResponseHttp> Handle(AddProductCommandNew request, CancellationToken cancellationToken)
            {
                try
                {
                    var product = _mapper.Map<Product>(request);

                    product = await productRepository.Post(product);
                    await productRepository.SaveChange(cancellationToken);

                    return new ResponseHttp()
                    {
                        Resultat = _mapper.Map<ProductDTO>(product),
                        Status = 200
                    };
                }
                catch (Exception ex)
                {
                    return new ResponseHttp
                    {
                        Fail_Messages = ex.Message,
                        Status = StatusCodes.Status400BadRequest,
                    };
                }
            }
        }
    }
}
