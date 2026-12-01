import React, {useState} from 'react';
import {colors} from '../styles/colors';
import {typography} from '../styles/typography';

export const ThemeContext = React.createContext();

const ThemeProvider = ({children}) => {
  const [isLightTheme, setLightTheme] = useState(false);
  const toggleTheme = () => setLightTheme(previousState => !previousState);

  const theme = {
    colors: isLightTheme ? colors.yellow : colors.marron,
    typography,
    toggleTheme,
    isLightTheme,
  };

  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
};

export default ThemeProvider;
