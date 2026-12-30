import React from 'react'
import Header from './Component/Header'
import Hero from './Component/Hero'
import How_work from './Component/How_work'
import Why_choose from './Component/Why_choose'
import Benefits_grid from './Component/Benefits_grid'
import Trust from './Component/Trust'
import GetStarted from './Component/GetStarted'
import SearchAndBook from './Component/SearchAndBook'
import Other_industries from './Component/Other_industries'
import Footer from './Component/Footer'
export const metadata = {
  title: "A Smarter Schedule for Home Inspectors | Work Smarter, Inspect More",
  description:
    "My Job Schedule helps home inspectors reduce travel time, complete more inspections, and stay organized all day. Work smarter, drive less, and offer a better client experience with an optimized scheduling system.",
};

const page = () => {
  return (

    <>
      <Header />
      <Hero />
      <How_work />
      <Why_choose
        img={"second-line.png"}
        title={"How It Helps You"}
        pera={"These tools make your workday easier, keep you on schedule, and help every customer feel confident in the service you provide."}
        subtitle={"Tools Designed To Make Every Workday Easier"}

        mainImage="why5.webp"
        items={[
          {
            title: "Stay on Time",
            description: "Shorter routes help you arrive exactly when expected, keeping clients happy with reliable and punctual service.",
            image: "faq1.png"
          },
          {
            title: "Easy Calendar Sync",
            description: "Keep bookings visible in the calendar you already use, so nothing gets misplaced or double-booked.",
            image: "faq2.png"
          },
          {
            title: "Job Reminders",
            description: "You receive alerts before each inspection, helping you stay prepared and focused throughout the day.",
            image: "faq3.png"
          },
          {
            title: "Service Area Control",
            description: "Choose the zones where you want to work and build efficient routes that fit your plans.",
            image: "faq4.png"
          },
          {
            title: "No Extra Workload",
            description: "The system handles the routing logic automatically, giving you more time to focus on inspections.",
            image: "faq5.png"
          },
          {
            title: "Comfortable Work Pace",
            description: "A calm, organized schedule means finishing the day with more energy and less stress.",
            image: "faq6.png"
          }
        ]}
      />

      <SearchAndBook pera="Make your workday easier by reducing unnecessary travel, staying focused on inspections, and keeping your schedule fully organized from start to finish with zero extra effort.
" bg="carpentry.webp" title="Feel the Difference Today
" />
      <Benefits_grid />

      <Trust
        title="Easy to Begin"
        waveImg="wave-pink.png"
        arrowImg="arrowme.png"
        paragraph="You don’t need to change how you work. Just let your schedule work better."

        items={[
          {
            title: "Quick Setup",
            description:
              "Create your profile, choose service areas, and connect your calendar — ready in minutes."
          },
          {
            title: "Simple for Clients",
            description:
              "They see accurate availability and book with confidence."
          },
          {
            title: "Support for Your Growth",
            description:
              "A system designed to help your business stay strong and continue expanding."
          }
        ]}

        starlineImg="starline.png"

        images={[
          "app-calendar.png",
          "app-appointments.png"
        ]}
      />

      <GetStarted
        title="Try It Today"
        titleImg="yellow.png"
        description="Start now and see how quickly your schedule becomes easier to manage, helping your inspections run smoothly and your customers stay satisfied."
        mainImage="app-dashboard.png"
        bigVector="bigvector.png"
        tildeImage="tildarow.png"
      />
      <Other_industries />
      <Footer />
    </>
  )
}

export default page
