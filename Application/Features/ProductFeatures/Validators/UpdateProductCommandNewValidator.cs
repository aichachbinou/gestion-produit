using Application.Common.Constants;
using Application.Common.Validator;
using Application.Features.ProductFeatures.Commands;
using Application.Features.TestFeature.Commands;
using FluentValidation;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Application.Features.ProductFeatures.Validators
{
    public class UpdateProductCommandNewValidator : ValidatorBase<UpdateProductCommandNew>
    {
        public UpdateProductCommandNewValidator()
        {
            RuleFor(v => v.name).NotEmpty()
                 .WithMessage(ValidationConstants.FirstNameMustHasValue);
            RuleFor(v => v.brand).NotEmpty()
                .WithMessage(ValidationConstants.BrandMustHasValue);

            RuleFor(v => v.volume).NotEmpty()
               .WithMessage(ValidationConstants.VolumeMustHasValue);
            RuleFor(v => v.genre).NotEmpty()
               .WithMessage(ValidationConstants.GenreMustHasValue);
            RuleFor(v => v.price).NotEmpty()
               .WithMessage(ValidationConstants.PriceMustHasValue);
            RuleFor(v => v.reference).NotEmpty()
               .WithMessage(ValidationConstants.ReferenceMustHasValue);
            RuleFor(v => v.description).NotEmpty()
               .WithMessage(ValidationConstants.DescriptionMustHasValue);
            RuleFor(v => v.stock).NotEmpty()
               .WithMessage(ValidationConstants.StockMustHasValue);
            RuleFor(v => v.category).NotEmpty()
               .WithMessage(ValidationConstants.CategoryMustHasValue);
        }
    }
}

