import type {
  ActivationLinkDocument,
  ActivationLinkType,
} from "../types/ActivationLink.ts";
import ActivateLinkModel from "../models/activateLinkModel.ts";
import ApiError from "../exceptions/api-error.ts";

type CreateLinkModel = (linkData: ActivationLinkType) => Promise<void>;
type FindLinkByUserId = (userId: string) => Promise<ActivationLinkDocument>;
type ConfirmLink = (link: string) => Promise<ActivationLinkDocument>;

class ActivateLinkService {
  createLinkModel: CreateLinkModel = async (linkData: ActivationLinkType) => {
    await ActivateLinkModel.create({ ...linkData });
  };

  findLinkByUserId: FindLinkByUserId = async (userId) => {
    const linkModel = await ActivateLinkModel.findOne({ user_id: userId });
    if (!linkModel) {
      throw ApiError.UNAUTORIZED();
    }
    return linkModel;
  };

  confirmLink: ConfirmLink = async (link) => {
    const findLink = `${process.env.CLIENT_URL}auth/activate/` + link;
    const linkModel = await ActivateLinkModel.findOne({
      activation_link: findLink,
    });
    if (!linkModel) {
      throw ApiError.UNAUTORIZED();
    }
    if (linkModel.is_active) {
      return linkModel;
    }
    linkModel.is_active = true;
    await linkModel.save();
    return linkModel;
  };
}

export default new ActivateLinkService();
