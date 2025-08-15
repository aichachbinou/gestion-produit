using Application.Features.ProductFeatures.Dtos;
using Application.Features.TestFeature.Dtos;
using Application.Interfaces;
using Application.Setting;
using AutoMapper;
using Domain.Common;
using MediatR;
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Application.Features.ProductFeatures.Queries
{
    public record GetAllProductNewQuery(int? pageNumber, int? pageSize) : IRequest<ResponseHttp>
    {
        public class GetAllProductNewQueryHandler : IRequestHandler<GetAllProductNewQuery, ResponseHttp>
        {
            private readonly IProductRepository productRepository;
            private readonly IMapper _mapper;

            public GetAllProductNewQueryHandler(IProductRepository productRepository, IMapper mapper)
            {
                this.productRepository = productRepository;
                _mapper = mapper;
            }

            public async Task<ResponseHttp> Handle(GetAllProductNewQuery request, CancellationToken cancellationToken)
            {
                var product = await productRepository.GetAllWithTypesAsync(request.pageNumber, request.pageSize, cancellationToken);

                if (product == null)
                    return new ResponseHttp
                    {
                        Fail_Messages = "No test found !",
                        Status = StatusCodes.Status400BadRequest,
                    };

                var customersToReturn = _mapper.Map<PagedList<ProductDTO>>(product);
                return new ResponseHttp
                {
                    Status = 200,
                    Resultat = customersToReturn
                };
            }
        }
    }
}
