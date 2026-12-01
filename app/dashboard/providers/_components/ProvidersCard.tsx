import { API_URL } from "@/constants";
import { Provider } from "@/entities";
import { authHeaders } from "@/helpers/authHeaders";
import ProviderCard from "./_components/ProviderCard";

export default function ProviderCard({ provider }: { provider: Provider }) {
  return (
    <Card className="w-full min-w-[350px] max-w-[350px]">
      <CardHeader><b>{provider.providerName}</b></CardHeader>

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
        {provider?.products?.length !=== 0 ? (
            <p>
              Tiene <b>{provider?.products?.length}</b> productos{provider.products.length > 1 ? "s" : ""}
            </p>
          ) : (
            <p>No tiene productos</p>
          )
        }
      </CardBody>
    </Card>
  );
}