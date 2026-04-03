import { useState } from 'react';
import Modal from './components/Modal';
import EquipmentList from './components/EquipmentList';
import Summary from './components/Summary';
import Buttons from './components/Buttons';
import { CAMPING_GEAR } from './data/campingGear';

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [showExtra, setShowExtra] = useState(false);

  const totalWeight = CAMPING_GEAR.reduce(
    (sum, item) => sum + item.weight,
    0
  );

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Camping Trip Summary</h2>

      <Summary totalWeight={totalWeight} />

      <button
        onClick={() => setIsOpen(true)}
        className="bg-zinc-800 text-white px-4 py-2 rounded mb-4"
      >
        View Equipment
      </button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <h3 className="text-xl font-bold mb-4">Packed Items</h3>
        <EquipmentList items={CAMPING_GEAR} />
      </Modal>

      <Buttons
        onInfo={() => setShowInfo(true)}
        onExtra={() => setShowExtra(true)}
      />

      <Modal isOpen={showInfo} onClose={() => setShowInfo(false)}>
        <h2 className="text-xl font-bold mb-4">Details</h2>
        <p>This is content injected inside the modal!</p>
      </Modal>

      <Modal isOpen={showExtra} onClose={() => setShowExtra(false)}>
        <h2 className="text-xl font-bold mb-4">Extra Info</h2>
        <p>Here is some additional information shown in another modal.</p>
      </Modal>
    </div>
  );
}