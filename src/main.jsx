import { createRoot } from "react-dom/client";
import "./index.css";
import backGroundShaps from "./assets/Rectangle.svg";
import logo from "./assets/Header Logo Container.svg";
import card1 from "./assets/Image Container.svg";
import card2 from "./assets/Image Container (1).svg";
import card3 from "./assets/Chart Container.svg";
import cv from "./assets/Oval (2).svg";
import cv2 from "./assets/Oval (3).svg";
import cv3 from "./assets/Oval (4).svg";
import bgimagef from "./assets/Footer Background.svg";
import social from "./assets/Footer Social Icons.svg";
import menu from "./assets/Group.svg";
createRoot(document.getElementById("root")).render(
  <>
    
    <header className="relative w-full  mt-[56px] flex justify-center items">
      <img
      src={backGroundShaps}
      className="absolute  top-[-243.1px] left-[67  1.9px]"
      alt=""
    />
      <div className="w-full h-[44px] container flex relative  items-center justify-between ">
        <img
          className="w-[145.53570556640625px] h-[23.740808486938477px]"
          src={logo}
          alt=""
        />
        <nav className="w-[398px] h-[19px] flex gap-[32px] ">
          <a
            href=""
            className="font-website text-[13px] font-medium hover:text-gray-400 hidden md:hidden lg:block"
          >
            Pricing
          </a>
          <a
            href=""
            className="font-website text-[13px] font-medium hover:text-gray-400 hidden md:hidden lg:block"
          >
            Product
          </a>
          <a
            href=""
            className="font-website text-[13px] font-medium hover:text-gray-400 hidden md:hidden lg:block"
          >
            About Us
          </a>
          <a
            href=""
            className="font-website text-[13px] font-medium hover:text-gray-400 hidden md:hidden lg:block"
          >
            Careers
          </a>
          <a
            href=""
            className="font-website text-[13px] font-medium hover:text-gray-400 hidden md:hidden lg:block"
          >
            Community
          </a>
        </nav>
        <button className="font-website w-[137px] h-[44px] rounded-[22px] text-[#FFFFFF] font-bold text-[13px] shadow-lg shadow-[#FF9F8E]-500/50 bg-famos hover:bg-[#F98F75] hidden md:hidden lg:block">
          Get Started
        </button>
        <img src={menu} alt="" className="block md:block lg:hidden" />
      </div>
    </header>

    <div className="relative w-full  flex justify-center mt-[120px]">
      <section className="flex container py-[48.5px] justify-between flex-wrap md:flex-wrap lg:flex">
        <div className="w-[540px]  h-[485px] ">
          <div className="gap-[16px] flex flex-col ]">
            <h1 className=" text-[56px] font-website font-bold text-[#242D52]  ">
              Bring everyone together to build better products.
            </h1>

            <p className="text-[16px] font-website w-[350px]  font-Regular text-base text-gray-400 ]">
              Manage makes it simple for software teams to plan day-to-day tasks
              while keeping the larger team goals in view.
            </p>
          </div>
          <button className="font-website w-[137px] h-[44px] mt-[40px] rounded-[22px] text-[#FFFFFF] font-bold text-[13px] shadow-lg shadow-[#FF9F8E]-500/50 bg-famos hover:bg-[#F98F75]">
            Get Started
          </button>
        </div>
        <div className="flex w-[540px] h-[485px] flex-wrap ">
          <img src={card1} alt="" className="w-[260px] h-[235px]" />
          <img src={card2} alt="" className="w-[260px] h-[235px]" />
          <img src={card3} alt="" className="w-[260px] h-[235px] ml-[140px]" />
        </div>
      </section>
    </div>

    <div className="w-full flex justify-center mt-[132px] h-[533px]">
      <section className="container  flex justify-between flex-wrap md:flex-wrap lg:flex">
        <div className="w-[500px]  h-[198px] gap-[24px] ">
          <h1 className="font-website text-[40px] font-bold text-[#242D52] ">
            Advanced built-in reports
          </h1>
          <p className="font-website text-[16px] w-[450px] font-400 mt-[24px]  text-gray-400 ">
            Manage provides all the functionality your team needs, without the
            complexity. Our software is tailor-made for modern digital product
            teams.{" "}
          </p>
        </div>
        <div className="w-[540px] h-[533px]  gap-[40px] flex flex-wrap">
          <div className="cardweb">
            <div className="flex gap-[24px]">
              <div className="w-[67px] h-[39px] rounded-[39px] bg-famos flex  py-[8px] px-[24px] text-16px font-bold text-[#FFFFFF] font-website">
                01
              </div>
              <div>
                <h1 className="font-website font-bold text-[16px] my-[8px] text-[#242D52] ">
                  Track company-wide progress
                </h1>
                <p className="font-website font-[400px] text-[16px] text-gray-400">
                  {" "}
                  See how your day-to-day tasks fit into the wider vision. Go
                  from tracking progress at the milestone level all the way done
                  to the smallest of details. Never lose sight of the bigger
                  picture again.
                </p>
              </div>
            </div>
          </div>

          <div className="cardweb">
            <div className="flex gap-[24px]">
              <div className="w-[67px] h-[39px] rounded-[39px] bg-famos flex  py-[8px] px-[24px] text-16px font-bold text-[#FFFFFF] font-website">
                02
              </div>
              <div>
                <h1 className="font-website font-bold text-[16px] my-[8px] text-[#242D52] ">
                  Track company-wide progress
                </h1>
                <p className="font-website font-[400px] text-[16px] text-gray-400">
                  {" "}
                  Set internal delivery estimates and track progress toward
                  company goals. Our customisable dashboard helps you build out
                  the reports you need to keep key stakeholders informed.
                </p>
              </div>
            </div>
          </div>

          <div className="cardweb">
            <div className="flex gap-[24px]">
              <div className="w-[67px] h-[39px] rounded-[39px] bg-famos flex  py-[8px] px-[24px] text-16px font-bold text-[#FFFFFF] font-website">
                03
              </div>
              <div>
                <h1 className="font-website font-bold text-[16px] my-[8px] text-[#242D52] ">
                  Everything you need in one place
                </h1>
                <p className="font-website font-[400px] text-[16px] text-gray-400">
                  {" "}
                  Stop jumping from one service to another to communicate, store
                  files, track tasks and share documents. Manage offers an
                  all-in-one team productivity solution.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>

    <div className="w-full h-[470px]  mt-[149px] flex justify-center">
      <section className="container flex flex-col items-center">
        <h1 className="font-website text-[40px] font-bold text-[#242D52] ">
          What they’ve said
        </h1>
        <div className="flex mt-[64px]   ">
          <div className="flex gap-[16px w-full]   w-[440px] h-[256px] hidden md:hidden lg:block">
            <div className="flex flex-col items-center gap-[24px] bg-[#FAFAFA] relative">
              <img src={cv} className="absolute top-[-30px]" alt="" />
              <h3 className="font-website text-[16px] font-bold mt-[96px] text-[#242D52]">
                Anisha Li
              </h3>
              <p className="text-center font-website text-[16px] w-[450px] font-400   text-gray-400">
                “Manage has supercharged our team’s workflow. The ability to
                maintain visibility on larger milestones at all times keeps
                everyone motivated.”
              </p>
            </div>
          </div>

          <div className="flex gap-[16px w-full]  w-[440px] h-[256px]">
            <div className="flex flex-col items-center gap-[24px] bg-[#FAFAFA] relative">
              <img src={cv2} className="absolute top-[-30px]" alt="" />
              <h3 className="font-website text-[16px] font-bold mt-[96px] text-[#242D52]">
                Ali Bravo
              </h3>
              <p className="text-center font-website text-[16px] w-[450px] font-400   text-gray-400">
                “We have been able to cancel so many other subscriptions since
                using Manage. There is no more cross-channel confusion and
                everyone is much more focused.”
              </p>
            </div>
          </div>

          <div className="flex gap-[16px w-full]  w-[440px] h-[256px] hidden md:hidden lg:block">
            <div className="flex flex-col items-center gap-[24px] bg-[#FAFAFA] relative">
              <img src={cv3} className="absolute top-[-30px]" alt="" />
              <h3 className="font-website text-[16px] font-bold mt-[96px] text-[#242D52]">
                Richard Watts
              </h3>
              <p className="text-center font-website text-[16px] w-[450px] font-400   text-gray-400">
                “Manage allows us to provide structure and process. It keeps us
                organized and focused. I can’t stop recommending them to
                everyone I talk to!”
              </p>
            </div>
          </div>
        </div>
        <button className="font-website mt-[48px]  w-[137px] h-[44px] rounded-[22px] text-[#FFFFFF] font-bold text-[13px] shadow-lg shadow-[#FF9F8E]-500/50 bg-famos hover:bg-[#F98F75]">
          Get Started
        </button>
      </section>
    </div>

    <div className="w-full flex justify-center items-center mt-[180px]  h-[220px ] relative">
      <img className="absolute bg-cover" src={bgimagef} alt="" />
      <div className="container flex items-center relative  justify-between flex-wrap md:flex-wrap lg:flex-nowrap">
        <h1 className="font-website text-[40px] font-bold  text-[#FFFFFF] w-[475px]">
          Simplify how your team works today.
        </h1>
        <button className="font-website   w-[137px] h-[44px] rounded-[22px] text-famos font-bold text-[13px] shadow-lg shadow-[#FF9F8E]-500/50 bg-[#FFFFFF] hover:text-[#F98F75]">
          Get Started
        </button>
      </div>
    </div>

    <footer className="w-full flex justify-center items-center bg-[#1D1E25] h-[537px]  md:h-[500px] lg:h-[250px] ">
      <div className="container  h-[128px] flex flex-wrap md:flex-wrap lg:flex-nowrap">
        <div className="w-[164px] flex flex-col gap-[84px] h-[127.74080657958984px]">
          <img src={logo} alt="" />
          <img src={social} alt="" />
        </div>

        <div className="w-[542px] h-[128px] ml-[118px] flex">
          <div className="gap-[8px] flex flex-col w-[255px]">
            <a
              href=""
              className="font-website text-[13px] hover:text-[#F3603C]  text-[#FFFFFF] font-medium"
            >
              Home
            </a>
            <a
              href=""
              className="font-website text-[13px] hover:text-[#F3603C] text-[#FFFFFF]  font-medium"
            >
              Pricing
            </a>
            <a
              href=""
              className="font-website text-[13px] hover:text-[#F3603C] text-[#FFFFFF]  font-medium"
            >
              Products
            </a>
            <a
              href=""
              className="font-website text-[13px] hover:text-[#F3603C] text-[#FFFFFF]  font-medium"
            >
              About Us
            </a>
          </div>

          <div className="gap-[8px] flex flex-col">
            <a
              href=""
              className="font-website text-[13px] text-[#FFFFFF] hover:text-[#F3603C]  font-medium"
            >
              Careers{" "}
            </a>
            <a
              href=""
              className="font-website text-[13px] text-[#FFFFFF] hover:text-[#F3603C] font-medium"
            >
              Community{" "}
            </a>
            <a
              href=""
              className="font-website text-[13px] text-[#FFFFFF] hover:text-[#F3603C]  font-medium"
            >
              Privacy Policy{" "}
            </a>
          </div>
        </div>

        <div className="w-[272px] h-[128px]">
          <div className="flex gap-8">
            <input
              className="w-[200px] h-[44px] bg-[#FFFFFF]  pl-[16px] font-website font-[400] text-[13px] rounded-[22px]"
              type="text"
              placeholder="Updates in your inbox…"
            />
            <button className="font-website   w-[64px] h-[44px] rounded-[22px] text-[#FFFFFF] font-bold text-[13px] shadow-lg shadow-[#FF9F8E]-500/50 bg-famos hover:bg-[#F98F75]">
              Go
            </button>
          </div>
          <p className="text-[13px] font-website mt-[65px] text-right  font-Regular text-base text-gray-400 font-[500] ]">
            Copyright 2020. All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  </>
);
