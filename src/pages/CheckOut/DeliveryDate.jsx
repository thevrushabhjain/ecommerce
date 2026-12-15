import dayjs from "dayjs";

export function DeliveryDate({ cartItem, deliveryOptions }) {
  const selectedDeliveryOption = deliveryOptions.find(
    (option) => option.id === cartItem.deliveryOptionId,
  );

  return (
    <div className="delivery-date">
      Delivery date:{" "}
      {selectedDeliveryOption
        ? dayjs(selectedDeliveryOption.estimatedDeliveryTimeMs).format("dddd, MMMM D")
        : "Unavailable"}
    </div>
  );
}
