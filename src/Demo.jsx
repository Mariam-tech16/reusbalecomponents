// src/Demo.jsx
import React, { useState } from "react";
import Button from "./components/Button";
import Input from "./components/Input";
import Card from "./components/Card";
import Modal from "./components/Modal";
import Alert from "./components/Alert";
import { ShoppingCart, PlusCircle } from "lucide-react";

const Demo = () => {
    const [showModal, setShowModal] = useState(false);
    const [inputValue, setInputValue] = useState("");
    const [alertType, setAlertType] = useState("info");

    return (
        <div className="p-8 space-y-8 bg-gray-50 min-h-screen">
            <h1 className="text-2xl font-bold text-center">Reusable Components Demo</h1>
            <hr />
            <h1 className="text-xl font-bold text-center">Buttons</h1>
            {/* Buttons */}
            <div className="flex gap-3 flex-wrap">
                <Button icon={ShoppingCart}>Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="danger">Danger</Button>
                <Button size="sm" icon={PlusCircle}>
                    Small
                </Button>
                <Button loading>Loading</Button>
            </div>
            <hr />
            <h1 className="text-xl font-bold text-center">Inputs</h1>

            {/* Input */}
            <Input
                label="Email"
                type="email"
                placeholder="Enter your email"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                required
                success={inputValue.includes("@") ? "Valid email" : ""}
                error={
                    inputValue && !inputValue.includes("@") ? "Invalid email format" : ""
                }
            />
            <hr />
            <h1 className="text-xl font-bold text-center">Card</h1>
            {/* Card */}
            <Card
                image="https://picsum.photos/400/200"
                title="Luxury Villa"
                subtitle="$950,000 - Cairo"
            >
                <Button variant="primary" icon={ShoppingCart}>
                    Add to Cart
                </Button>
            </Card>
            <hr />
            <h1 className="text-xl font-bold text-center">Modal</h1>
            {/* Modal */}
            <div>
                <Button onClick={() => setShowModal(true)}>Open Modal</Button>
                <Modal
                    isOpen={showModal}
                    onClose={() => setShowModal(false)}
                    title="Example Modal"
                >
                    <p>This is a reusable modal component with children support!</p>
                </Modal>
            </div>
       <hr/>
            <h1 className="text-xl font-bold text-center">Alert</h1>
            {/* Alerts */}
            <div className="space-y-2">
                <Button onClick={() => setAlertType("success")}>Show Success</Button>
                <Button variant="secondary" onClick={() => setAlertType("error")}>
                    Show Error
                </Button>
                <Button variant="danger" onClick={() => setAlertType("info")}>
                    Show Info
                </Button>

                <Alert type={alertType} message={`This is a ${alertType} message!`} />
            </div>
        </div>
    );
};

export default Demo;