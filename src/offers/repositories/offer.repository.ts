import { Injectable } from "@nestjs/common";
import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";
import { Offer } from "../entities/offer.entity";

@Injectable()
export class OfferRepository {
  constructor(
    @InjectRepository(Offer)
    private readonly repository: Repository<Offer>
  ) {}

  async saveOffer(offer: Offer): Promise<Offer> {
    return this.repository.save(offer);
  }

  async saveOffers(offers: Offer[]): Promise<Offer[]> {
    return this.repository.save(offers);
  }

  async findByProviderAndExternalId(
    providerName: string,
    externalOfferId: string
  ): Promise<Offer | null> {
    return this.repository.findOne({
      where: {
        providerName,
        externalOfferId,
      },
    });
  }

  async findAll(): Promise<Offer[]> {
    return this.repository.find({
      order: {
        createdAt: "DESC",
      },
    });
  }

  async findByProvider(providerName: string): Promise<Offer[]> {
    return this.repository.find({
      where: {
        providerName,
      },
      order: {
        createdAt: "DESC",
      },
    });
  }
}
