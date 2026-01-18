import services from "@/data/services.json";

export default async function ServiceDetailPage({ params }) {
  // ⚡️ Unwrap params
  const resolvedParams = await params; 
  const serviceId = resolvedParams.id;

  const service = services.find((s) => s.id === serviceId);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050B1A] text-white">
        <h1 className="text-3xl font-bold">Service Not Found!</h1>
      </div>
    );
  }
  

  return (
    <div className="min-h-screen bg-[#050B1A] text-white px-6 py-12 mt-8">
      <h1 className="text-4xl font-bold mb-6">{service.name}</h1>
      <img
        src={service.image}
        alt={service.name}
        className="w-[600px] h-[500px] mx-auto object-contain rounded-xl"
      />
      <p className="mb-4 text-white/80">{service.fullDescription}</p>
      <ul className="mb-4 text-white/80">
        <li><strong>Price per Hour:</strong> ৳ {service.pricePerHour}</li>
        <li><strong>Minimum Duration:</strong> {service.minimumDuration} hours</li>
        <li><strong>Availability:</strong> {service.availability}</li>
        <li><strong>Experience Required:</strong> {service.experienceRequired}</li>
        <li><strong>Includes:</strong> {service.includes.join(", ")}</li>
      </ul>
      
    </div>
  );
}
