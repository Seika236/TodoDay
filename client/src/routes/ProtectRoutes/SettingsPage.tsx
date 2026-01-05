import Header from "@/components/Header.tsx";
import SettingField from "@/components/UI/SettingField.tsx";
import MoonIcon from "@/assets/icons/moon-icon.tsx";
import CheckBox from "@/components/UI/CheckBox.tsx";
import { type ChangeEvent, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/reducer.ts";
import { setTheme } from "@/store/reducers/settingsReducer.ts";
import LanguageIcon from "@/assets/icons/language-icon.tsx";
import RestIcon from "@/assets/icons/rest-icon.tsx";
import WorkIcon from "@/assets/icons/work-icon.tsx";
import InputTimer from "@/components/UI/InputTimer.tsx";
import { type SettingsObj } from "@/types/Settings.ts";
import type { OptionType } from "@/types/IForm.ts";
import Select from "@/components/UI/Select.tsx";
import OptionList from "@/components/OptionList.tsx";
import Loader from "@/components/UI/Loader.tsx";
import ActionContainer from "@/components/ActionContainer.tsx";
import ActionButton from "@/components/UI/ActionButton.tsx";
import { fetchSetSettings } from "@/store/reducers/actionCreator/settingsAction.ts";
import Main from "@/components/Main.tsx";

export default function () {
  const dispatch = useAppDispatch();
  const settings = useAppSelector((state) => state.slicesReducer.settings);
  const [options] = useState<OptionType[]>([
    { name: "English", value: "English" },
    { name: "Russian", value: "Russian" },
  ]);
  const userId = useAppSelector((state) => state.slicesReducer.auth.user?._id);
  const diveceTheme = localStorage.getItem("theme");
  const [temporarySettings, setTemporarySettings] = useState<SettingsObj>({
    restTime: "",
    workTime: "",
    language: "",
  });

  const onThemeChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      dispatch(setTheme("dark"));
      localStorage.setItem("theme", "dark");
    } else {
      dispatch(setTheme("light"));
      localStorage.setItem("theme", "light");
    }
  };

  const isChange = Object.values(temporarySettings)
    .map((value) => {
      if (value) {
        const isIncludsMass = Object.values(settings).map((settingsValue) => {
          return value === settingsValue;
        });
        return isIncludsMass.includes(true) ? false : true;
      } else {
        return false;
      }
    })
    .includes(true);

  const onRestTimerChange = (event: ChangeEvent<HTMLInputElement>) => {
    setTemporarySettings((prevState) => ({
      ...prevState,
      restTime: event.target.value,
    }));
  };
  const onActionButtonClick = () => {
    if (userId) {
      if (isChange) {
        dispatch(
          fetchSetSettings({
            rest_time: temporarySettings.restTime || settings.restTime,
            work_time: temporarySettings.workTime || settings.workTime,
            language: temporarySettings.language || settings.language,
          }),
        );
      }
    }
  };

  const onWorkTimerChange = (event: ChangeEvent<HTMLInputElement>) => {
    setTemporarySettings((prevState) => ({
      ...prevState,
      workTime: event.target.value,
    }));
  };

  const onLanguageChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setTemporarySettings((prevState) => ({
      ...prevState,
      language: event.target.value,
    }));
  };

  return (
    <>
      {settings ? (
        <>
          <Header variant="Settings" />
          <Main className="text-start">
            <h1 className="sr-only">Settings</h1>
            <div className="grid gap-y-8 md:gap-y-10 lg:gap-y-12 mt-3 md:mt-5 lg:mt-7">
              <section aria-labelledby="section-title">
                <h2 id="section-general">General</h2>
                <SettingField
                  icon={() => <MoonIcon className="icon-size" />}
                  title="Dark theme"
                  actionElement={() => {
                    return (
                      <CheckBox
                        checked={diveceTheme === "dark" && true}
                        id="dark-light-theme"
                        onChange={onThemeChange}
                      />
                    );
                  }}
                />
                <SettingField
                  icon={() => <LanguageIcon className="icon-size" />}
                  title="Language"
                  actionElement={() => {
                    return (
                      <Select
                        value={temporarySettings.language || settings.language}
                        onChange={onLanguageChange}
                      >
                        <OptionList options={options} />
                      </Select>
                    );
                  }}
                />
              </section>
              <section aria-labelledby="section-timer">
                <h2 id="section-timer">TimerPage</h2>
                <SettingField
                  icon={() => <RestIcon className="icon-size" />}
                  title="Time rest"
                  actionElement={() => {
                    return (
                      <InputTimer
                        time={temporarySettings.restTime || settings.restTime}
                        label={"Time rest:"}
                        onChange={onRestTimerChange}
                        htmlFor="rest"
                      />
                    );
                  }}
                />
                <SettingField
                  icon={() => <WorkIcon className="icon-size" />}
                  title="TimerPage work"
                  actionElement={() => {
                    return (
                      <InputTimer
                        time={temporarySettings.workTime || settings.workTime}
                        label={"TimerPage work:"}
                        onChange={onWorkTimerChange}
                        htmlFor={"work"}
                      />
                    );
                  }}
                />
              </section>
              <ActionContainer>
                <ActionButton
                  disabled={!isChange}
                  variant="confirm"
                  onClick={onActionButtonClick}
                />
              </ActionContainer>
            </div>
          </Main>
        </>
      ) : (
        <Loader />
      )}
    </>
  );
}
