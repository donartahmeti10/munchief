import React from 'react';
import './SelectLanguage.scss';
import SingleLanguage from './SingleLanguage';
import { dataLocalStorage } from './dataLocalStorage';

import england from '../../../assets/Find/Flag_of_the_United_Kingdom.png';
import albania from '../../../assets/Find/Flag_of_Albania.png';
import german from '../../../assets/Find/2560px-Flag_of_Germany.svg.png';



import { useDispatch , useSelector} from 'react-redux';
import {chooseLanguage } from '../../../store/actions/languageAction';
import {MdKeyboardArrowDown} from 'react-icons/md'

function SelectLanguage(){

    const dispatch = useDispatch();
    const language = useSelector((state) => state.language.language);

    const languages = [
        { value: 'en-GB', lang: 'EN', flag: england },
        { value: 'sq-AL', lang: 'SQ', flag: albania },
        { value: 'de-DE', lang: 'GE', flag: german },
        // { value: 'fr-FR', lang: 'French', flag: france },
        // { value: 'it-IT', lang: 'Italian', flag: italy },
        // { value: 'es-ES', lang: 'Spanish', flag: spain },
        // { value: 'tr-TR', lang: 'Turkish', flag: turkey },
        // { value: 'pr-PR', lang: 'Portuguese', flag: portugal},
        // { value: 'rs-RS', lang: 'Russian', flag: russia},
        // { value: 'ch-CH', lang: 'Chinese', flag: china},
        // { value: 'jp-JP', lang: 'Japanese ', flag: japan}
    ];

      const handleLanguageChange = (language, locale) => {
        dispatch(chooseLanguage(locale));
        dataLocalStorage.setLanguage(language);
        dataLocalStorage.setLocale(locale);
      };
      let flag = null;
      switch (dataLocalStorage.getLocale()) {
        case 'en-GB':
          flag = england;
          break;
        case 'sq-AL':
          flag = albania;
          break;
        case 'de-DE':
          flag = german;
          break;
        default:
          flag = england;
      }
      return (
        <div className='select-language'>
          <img src={flag} alt='selected flag' />
          {/* {dataLocalStorage.getLanguage()} */}
          <MdKeyboardArrowDown className='arrow' styles='up' />
    
          <div className='dropdown'>
            {languages
              .sort(function (a, b) {
                let lang1 = a.lang.toUpperCase();
                let lang2 = b.lang.toUpperCase();
                if (lang1 < lang2) {
                  return -1;
                }
                if (lang1 > lang2) {
                  return 1;
                }
                // names must be equal
                return 0;
              })
              .map((thisLang, i) => {
                return (
                  <SingleLanguage
                    value={thisLang.value}
                    key={i}
                    handleLanguageChange={() =>
                      handleLanguageChange(thisLang.lang, thisLang.value)
                    }
                    styles={thisLang.value === language && 'selected'}
                    language={thisLang.lang}
                    flag={thisLang.flag}
                  ></SingleLanguage>
                );
              })}
          </div>
        </div>
      );
}
export default SelectLanguage;