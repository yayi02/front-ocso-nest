"use server";

import { API_URL } from "@/constants";
import { authHeaders } from "@/helpers/authHeaders";

export async function updateLocation(store: string, formData: FormData) {

  let location: any = {};
  let locationLatLng = [0, 0];

  for (const key of formData.keys()) {
    const value = formData.get(key);

    if (value) {
      if (key === "locationLat") {
        locationLatLng[0] = +value;
      } else if (key === "locationLng") {
        locationLatLng[1] = +value;
      } else {
        location[key] = formData.get(key);
      }
    }
  }

  location.locationLatLng = locationLatLng;

  const response = await fetch(`${API_URL}/locations/${store}`, {
    method: "PATCH"
    body : JSON.stringify(location),
    headers: {
      'content-type' : 'application/json',
      ...authHeaders()
    }
  });
  const {locationId} : Location = await response.json()
  if (response.status === 200) {
    revialidateTag("dashboard:locations")
    revialidateTag('dashboard:locations:${store}')
    redirect('/dashboard?store=${locationId}')
  }
}