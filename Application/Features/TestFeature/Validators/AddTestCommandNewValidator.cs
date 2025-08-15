using Application.Common.Constants;
using Application.Common.Validator;
using Application.Features.ProductFeatures.Commands;
using Application.Features.TestFeature.Commands;
using Application.Setting;
using FluentValidation;

namespace Application.Features.CustomerFeatures.Validators
{
    public class AddTestCommandNewValidator : ValidatorBase<AddTestCommandNew>
    {
        public AddTestCommandNewValidator()
        {
            RuleFor(v => v.name).NotEmpty()
                .WithMessage(ValidationConstants.FirstNameMustHasValue);

            RuleFor(v => v.companyName).NotEmpty()
                .WithMessage(ValidationConstants.CompanyNameMustHasValue);

            RuleFor(v => v.contact).NotEmpty()
               .WithMessage(ValidationConstants.ContactMustHasValue);

        }

        public ResponseHttp Validate(ValidationContext<AddProductCommandNew> validationContext)
        {
            throw new NotImplementedException();
        }
    }
}
