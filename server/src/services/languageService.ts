import LanguageDTO from "../DTO/LanguageDTO.ts";
import LanguageModel from "../models/languageModel.ts";
import type { LanguageDocument } from "../types/Language.ts";

type GetAllLanguages = () => Promise<LanguageDTO[]>;
type CreateLanguage = (name: string) => Promise<LanguageDTO>;
type GetLanguageById = (languageId: string) => Promise<LanguageDocument | null>;

class LanguageService {
  getAllLanguages: GetAllLanguages = async function () {
    const languages = await LanguageModel.find();
    const languagesDTO = languages.map((language) => {
      return new LanguageDTO({ name: language.name, id: language._id });
    });
    return languagesDTO;
  };

  getLanguageById: GetLanguageById = async (languageId) => {
    const language = await LanguageModel.findOne({ _id: languageId });
    return language;
  };

  createLanguage: CreateLanguage = async (name) => {
    const createdLanguage = await LanguageModel.create({ name: name });
    const languageDTO = new LanguageDTO({
      name: createdLanguage.name,
      id: createdLanguage._id,
    });
    return languageDTO;
  };
}

export default new LanguageService();
