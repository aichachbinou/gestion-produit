using Application.Interfaces;
using Application.Setting;
using MediatR;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Application.Features.ProductFeatures.Queries
{
    
        public class GetProductByIdQuery : IRequest<ResponseHttp>
        {
            public Guid Id { get; set; }

            public GetProductByIdQuery(Guid id)
            {
                Id = id;
            }

            public class GetNavigatorByIdQueryHandler : IRequestHandler<GetProductByIdQuery, ResponseHttp>
            {
                private readonly IDematContext _trackingContext;

                public GetNavigatorByIdQueryHandler(IDematContext trackingContext)
                {
                    _trackingContext = trackingContext;
                }
                public async Task<ResponseHttp> Handle(GetProductByIdQuery request, CancellationToken cancellationToken)
                {
                    var naviagtor = await _trackingContext.Tests
                        .Where(x => x.Id == request.Id)
                        .SingleOrDefaultAsync(cancellationToken);
                    if (naviagtor == null)
                        return new ResponseHttp()
                        {
                            Resultat = "Not Found",
                            Status = 404,
                            Fail_Messages = "NoT Exist a Test with this Id"
                        };
                    return new ResponseHttp()
                    {
                        Resultat = naviagtor,
                        Status = 200,
                        Fail_Messages = "None"
                    };
                }
            }
        }
    }

