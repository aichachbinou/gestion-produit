using Application.Features.ProductFeatures.Dtos;
using Application.Interfaces;
using Application.Setting;
using AutoMapper;
using Domain.Entities;
using MediatR;
using Microsoft.AspNetCore.Http;

namespace Application.Features.ProductFeatures.Commands
{
    public record UpdateProductCommandNew(
    Guid productId,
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
        public class UpdateProductCommandNewHandler : IRequestHandler<UpdateProductCommandNew, ResponseHttp>
        {
            private readonly IProductRepository productRepository;
            private readonly IMapper _mapper;


            public UpdateProductCommandNewHandler(IProductRepository productRepository, IMapper mapper)
            {
                this.productRepository = productRepository;
                _mapper = mapper;
            }

            public async Task<ResponseHttp> Handle(UpdateProductCommandNew request, CancellationToken cancellationToken)
            {
                Product? product = await productRepository.GetById(request.productId);

                if (product == null)
                {
                    return new ResponseHttp
                    {
                        Resultat = this._mapper.Map<ProductDTO>(product),
                        Fail_Messages = "Customer with this Id not found.",
                        Status = StatusCodes.Status400BadRequest,
                    };
                }
                else
                {
                    product.Id = request.productId;
                    product.Reference = request.reference;
                    product.Name = request.name;
                    product.Volume = request.volume;
                    product.Brand = request.brand;
                    product.Description = request.description;
                    product.Price = request.price;
                    product.Genre = request.genre;
                    product.Stock = request.stock;
                    product.Category = request.category;
                    await productRepository.Update(product);
                    await productRepository.SaveChange(cancellationToken);

                    var customerToReturn = _mapper.Map<ProductDTO>(product);
                    return new ResponseHttp
                    {
                        Resultat = customerToReturn,
                        Status = StatusCodes.Status200OK,
                    };

                }

            }
        }
    }
}
