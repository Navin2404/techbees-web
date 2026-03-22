import '@/styles/globals.css'
import type { AppProps } from 'next/app'
import 'aos/dist/aos.css';
import { NextPage } from 'next';
import React from 'react';
import AOS from 'aos';
import Head from 'next/head';

type NextPageWithLayout = NextPage & {
  getLayout?: (page: React.ReactElement) => React.ReactNode;
  authenticate?: boolean;
};

type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout;
};

function handleExitComplete() {
  if (typeof window !== "undefined") {
    window.scrollTo({ top: 0 });
  }
}

export default function App({ Component, pageProps }: AppPropsWithLayout) {
  const getLayout = Component.getLayout ?? ((page) => page);
  
  const authProps = Component.authenticate;  
  
  React.useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 600,
      easing: 'ease-in-sine',
      delay: 100,
    });
  }, [])

  return (
    <div>
      <Head>
        <title>Techbees</title>
        <meta
          name="description"
          content="TechbeesHive Technologies - A leading IT company offering innovative technology solutions, software development, and digital transformation services to businesses worldwide."
        />
        <link rel="preconnect" href="https://fonts.googleapis.com"></link>
        <link rel="preconnect" href="https://fonts.gstatic.com"></link>
        <link href="https://fonts.googleapis.com/css2?family=Aoboshi+One&family=Lobster+Two&family=Neuton:wght@200;300&display=swap" rel="stylesheet"></link>
      </Head>
      {getLayout(<Component {...pageProps} />)}
      <script
        dangerouslySetInnerHTML={{
          __html: `
                var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
                (function(){
                var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
               s1.async=true;
               s1.src='https://embed.tawk.to/67471f902480f5b4f5a4ad89/1idmt6jda';
               s1.charset='UTF-8';
               s1.setAttribute('crossorigin','*');
               s0.parentNode.insertBefore(s1,s0);
               })();

              `,
        }}
      />
    </div>
  )
}
