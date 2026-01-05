import SettingsModel from "../models/settingsModel.ts";
import SettingsDTO from "../DTO/SettingsDTO.ts";
import ApiError from "../exceptions/api-error.ts";
import LanguageModel from "../models/languageModel.ts";
import LanguageService from "./languageService.ts";

type GetSettingsById = (
  userId: string | undefined,
) => Promise<SettingsDTO | null>;
type SetSettings = (
  settings: SettingsDTO,
  userId: string,
) => Promise<SettingsDTO>;
type CreateSettings = (userId: string | undefined) => Promise<SettingsDTO>;

class SettingsService {
  getSettingsById: GetSettingsById = async function (userId) {
    if (!userId) {
      throw ApiError.BADREQUEST("не передан id пользователя");
    }
    const settings = await SettingsModel.findOne({ user_id: userId });
    if (!settings) {
      return settings;
    }

    const languageDocument = await LanguageService.getLanguageById(
      settings.language_id,
    );
    if (!languageDocument) {
      throw ApiError.BADREQUEST("не удалось найти пользовательские настройки");
    }
    const settingsDTO = new SettingsDTO({
      rest_time: settings.rest_time,
      work_time: settings.work_time,
      language: languageDocument.name,
    });
    return settingsDTO;
  };

  createSettings: CreateSettings = async function (userId) {
    if (!userId) {
      throw ApiError.BADREQUEST("не передан id пользователя");
    }
    const defaultLanguage = "English";
    const languageDocument = await LanguageModel.findOne({
      name: defaultLanguage,
    });
    if (!languageDocument) {
      throw ApiError.BADREQUEST("такой язык не существует в bd");
    }
    const createdSettings = await SettingsModel.create({
      user_id: userId,
      language_id: languageDocument._id,
      rest_time: "00:10",
      work_time: "01:00",
    });
    const SettingsDto = new SettingsDTO({
      ...createdSettings,
      language: defaultLanguage,
    });
    return SettingsDto;
  };

  setSettings: SetSettings = async function (settings, userId) {
    const SettingsDocument = await SettingsModel.findOne({
      user_id: userId,
    });
    if (!SettingsDocument) {
      throw ApiError.BADREQUEST("не удалось получить настройки пользователя");
    }
    const LanguageDocument = await LanguageModel.findOne({
      name: settings.language,
    });
    if (!LanguageDocument) {
      throw ApiError.BADREQUEST("нет такой модели языка");
    }

    SettingsDocument.language_id = LanguageDocument._id;
    SettingsDocument.work_time = settings.work_time;
    SettingsDocument.rest_time = settings.rest_time;
    await SettingsDocument.save();
    return settings;
  };
}

export default new SettingsService();
