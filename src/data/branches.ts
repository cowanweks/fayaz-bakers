export interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string[];
  email: string;
  whatsapp: string;
  hours: string;
  image: string;
  mapUrl?: string;
}

export interface Region {
  id: string;
  name: string;
  branchId: string;
}

export const regions: Region[] = [
  { id: "lebanon", name: "Lebanon", branchId: "lebanon" },
  { id: "bamburi", name: "Bamburi", branchId: "bamburi" },
  { id: "mombasa", name: "Mombasa CBD", branchId: "lebanon" },
  { id: "malindi", name: "Malindi", branchId: "bamburi" },
  { id: "kilifi", name: "Kilifi", branchId: "bamburi" },
  { id: "nyali", name: "Nyali", branchId: "lebanon" },
  { id: "likoni", name: "Likoni", branchId: "lebanon" },
  { id: "kisauni", name: "Kisauni", branchId: "bamburi" },
  { id: "mvita", name: "Mvita", branchId: "lebanon" },
  { id: "mvita", name: "Mvita", branchId: "lebanon" },
  { id: "changamwe", name: "Changamwe", branchId: "lebanon" },
];

export const branches: Branch[] = [
  {
    id: "lebanon",
    name: "Fayaz Bakers - Lebanon Shop",
    address: "Lebanon Street, Off Moi Avenue, Mombasa",
    phone: ["+254 712 345 678", "+254 733 456 789"],
    email: "lebanon@fayazbakers.co.ke",
    whatsapp: "+254712345678",
    hours: "Mon - Sat: 6:00 AM - 8:00 PM\nSunday: 7:00 AM - 6:00 PM",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800",
  },
  {
    id: "bamburi",
    name: "Fayaz Bakers - Bamburi Shop",
    address: "Bamburi Beach Road, Near Bamburi Shopping Centre, Mombasa",
    phone: ["+254 722 987 654", "+254 744 876 543"],
    email: "bamburi@fayazbakers.co.ke",
    whatsapp: "+254722987654",
    hours: "Mon - Sat: 6:30 AM - 8:30 PM\nSunday: 7:00 AM - 7:00 PM",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
  },
  {
    id: "cowan",
    name: "Fayaz Bakers - Cowan Shop",
    address: "Cowan Luthuli Road, Near Bamburi Shopping Centre, Mombasa",
    phone: ["+254 768 676 944", "+254 790 407 037"],
    email: "cowanweks@fayazbakers.co.ke",
    whatsapp: "+254768676944",
    hours: "Mon - Sat: 6:30 AM - 8:30 PM\nSunday: 7:00 AM - 7:00 PM",
    image:
      "https://images.unsplash.com/photo-1763310100020-87988ddf2a27?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxN3x8fGVufDB8fHx8fA%3D%3D",
  },
];

export const getBranchByRegion = (regionId: string): Branch | undefined => {
  const region = regions.find((r) => r.id === regionId);
  if (!region) return undefined;
  return branches.find((b) => b.id === region.branchId);
};
