import updateProvider from "@/actions/providers/update";
import { Provider } from "@/entities";
import { Input, Button } from "@nextui-org/react";

export default function FormUpdateProvider({
  provider
}: {
  provider: Provider
}) {
  return (
    <>
    <form action={updateProviderWithId} "text-2xl px-2 bg-orange-200 rounded-md px-10 py-10 mr-20 items-center justify-center">
      <Input
        className="max-w-[250px]"
        defaultValue={provider.providerName}
        label="Nombre"
        placeholder="Pecsi"
        name="providerName"
      />

      <Input
        className="max-w-[250px]"
        defaultValue={provider.providerEmail}
        label="Correo"
        placeholder="business@pecsi.com"
        name="providerEmail"
      />

      <Input
        className="max-w-[250px]"
        defaultValue={provider.providerPhoneNumber}
        label="Número"
        placeholder="444XXXXXX"
        name="providerPhoneNumber"
      />
      <Button color="primary" type="submit">
        Actualizar
      </Button>
    </form>
    </>
  );
}