import '../styles/tailwind.css';

import {config, library} from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import React from "react";
import {
  faInfo,
  faCalendarDay,
  faLocationArrow,
  faUserFriends,
  faFilePdf
} from "@fortawesome/free-solid-svg-icons";
import {faEnvelope} from "@fortawesome/free-regular-svg-icons";

config.autoAddCss = false; // Tell Font Awesome to skip adding the CSS automatically since it's being imported above

library.add(faInfo, faCalendarDay, faLocationArrow, faUserFriends, faFilePdf, faEnvelope);


export default function MyApp({ Component, pageProps }) {
  return <Component {...pageProps} />
}
