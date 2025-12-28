import React from 'react'
import GoogleSignInButton from './ConnectInApp/GoogleSignInButton';
import { useActiveAccount } from 'thirdweb/react';

export default function Topbar() {
  const activeAccount = useActiveAccount();

  const noDisplayPaths = [
    "/nopath",
  ];

  if (noDisplayPaths.includes(window.location.pathname)) {
    return (<></>);
  }
  else {
    return (
      <div className="absolute flex justify-end bg-boredBGRed rounded-b-3xl top-0 w-full h-20 md:h-24 overflow-y-visible flex flex-row justify-between items-start px-4 z-30 pt-4">
        {(activeAccount) &&
          <GoogleSignInButton />
        }
      </div>
    )
  }
}