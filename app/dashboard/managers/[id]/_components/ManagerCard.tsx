import { Card, CardHeader, Divider, CardBody } from "@nextui-org/react";
import { Manager } from "@/entities";

export default function ManagerCard({ manager }: { manager: Manager }) {
return (
  <Card>
    <Card className="mx-20 py-2 text-center">
      <CardHeader>
        <p className="w-full">
          <b className="text-4xl">{data.managerFullName}</b>
        </p>
      </CardHeader>

      <Divider />

      <CardBody className= "flex flex-row flex-grow-0 item-center gap-10 justify-center">
        <div className= "flex flex-col text-lg">
        <p className="w-full" >
          Email: <b>{data.managerEmail}</b>
        </p>

        <p className="w-full">
          Teléfono: <b>{data.managerPhoneNumber}</b>
        </p>
        <p className="w-full">
            Salario: <b>{manager.managerSalary}</b>
            </p>
        <p className={manager.location ? "" : "hidden"}>
              Tienda: <Link href={{pathname: '/dashboard/locations', query:{store: manager?.location?.locationId}}}><b className="underline">{data.location.locationName}</b></Link>
            </p>
        </div>

        {data.location ? (
          <>

            <iframe
              className="border-2 border-orange-800 rounded-md my-2"
              width="300"
              height="200"
              src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyAz0Y6dhhUV1eZmt7-H4P01QQWCSEz3LBg&q=${data.location.locationLatLng[0]},${data.location.locationLatLng[1]}`}
            ></iframe>
          </>
        ) : (
          <p className="w-full text-4xl">No tiene tienda</p>
        )}
      </CardBody>
    </Card>
  </Card>
);
}