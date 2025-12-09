import { IsString, IsNotEmpty, IsUrl, IsOptional, IsNumber, Min, Max } from 'class-validator';

export class CreateOfferDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  slug: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsString()
  @IsNotEmpty()
  requirements: string;

  @IsUrl()
  @IsNotEmpty()
  thumbnail: string;

  @IsNumber()
  @Min(0)
  @Max(1)
  isDesktop: number;

  @IsNumber()
  @Min(0)
  @Max(1)
  isAndroid: number;

  @IsNumber()
  @Min(0)
  @Max(1)
  isIos: number;

  @IsUrl()
  @IsNotEmpty()
  offerUrlTemplate: string;

  @IsString()
  @IsOptional()
  providerName?: string;

  @IsString()
  @IsOptional()
  externalOfferId?: string;
}

