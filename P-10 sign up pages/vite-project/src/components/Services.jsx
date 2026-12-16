import React from "react";

const servicesData = [
  {
    id: 1,
    image: "/image/services/search-doctor.svg",
    title: "Search doctor",
    description:
      "Choose your doctor from thousands of specialist, general, and trusted hospitals",
  },
  {
    id: 2,
    image: "/image/services/pharmacy.svg",
    title: "Online pharmacy",
    description:
      "Buy your medicines with our mobile application with a simple delivery system",
  },
  {
    id: 3,
    image: "/image/services/consultation.svg",
    title: "Consultation",
    description:
      "Free consultation with our trusted doctors and get the best recomendations",
  },
  {
    id: 4,
    image: "/image/services/information.svg",
    title: "Details info",
    description:
      "Free consultation with our trusted doctors and get the best recomendations",
  },
  {
    id: 5,
    image: "/image/services/emergency.svg",
    title: "Emergency care",
    description:
      "You can get 24/7 urgent care for yourself or your children and your lovely family",
  },
  {
    id: 6,
    image: "/image/services/tracking.svg",
    title: "Tracking",
    description: "Track and save your medical history and health data",
  },
];

const Services = () => {
  return (
    <section className="services" id="services">
      <div className="services-header">
        <h2>Our services</h2>
        <div className="services-line"></div>
        <p>
          We provide to you the best choiches for you. Adjust it to your health
          needs and make sure your undergo treatment with our highly qualified
          doctors you can consult with us which type of service is suitable for
          your health
        </p>
      </div>
      <div className="services-grid">
      {servicesData.map((service)=>(
        <div className="services-card" key={service.id}>
            <img src={service.image} alt="" />
            <h3>{service.title}</h3>
            <p>{service.description}</p>
        </div>
      ))}
      </div>
      <div className="services-footer">
        <button type="button">Learn more</button>
      </div>
    </section>
  );
};

export default Services;
