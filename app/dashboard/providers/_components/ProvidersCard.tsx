import { API_URL } from "@/constants";
import { Provider } from "@/entities";
import { authHeaders } from "@/helpers/authHeaders";
import ProviderCard from "./_components/ProviderCard";

export default function ProviderCard({ provider }: { provider: Provider }) {
  return (
    <Card className="pr-20 justify-left text-left">
      <CardHeader>{provider.providerName}</CardHeader>

      <Divider />

      <CardBody>
        <p>
          Correo electrónico:
        </p>
        <b>{provider.providerEmail}</b>
        <p>
          Numero de teléfono: 
        </p>
        <b>{provider.providerPhoneNumber}</b>
        {
          provider.products ? (
            <p>
              Tiene <b>{provider.products.length}</b> productos
            </p>
          ) : (
            <p>No tiene productos</p>
          )
        }
      </CardBody>
    </Card>
  );
}