import React from 'react';
import { Outlet } from 'react-router-dom';
import Nav from './Nav';
import ScrollProgress from './ScrollProgress';
import Chatbot from './Chatbot';
import Tour from './Tour';

export default function Layout() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <Outlet />
      <Chatbot />
      <Tour />
    </>
  );
}
