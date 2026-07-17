import { MdInfoOutline, MdMemory, MdFlashOn, MdRouter } from 'react-icons/md';

const IoTComponentCard = ({ title, model, desc, icon: Icon }) => (
  <div className="p-4 bg-gray-50 dark:bg-darkbg/50 border border-gray-100 dark:border-darkborder/50 rounded-xl flex items-start gap-3">
    <div className="p-2.5 bg-primary-500/10 text-primary-500 rounded-xl flex-shrink-0">
      <Icon size={20} />
    </div>
    <div>
      <h4 className="text-xs font-bold text-gray-800 dark:text-white leading-tight">{title}</h4>
      <span className="text-[9px] text-gray-400 font-mono block mt-0.5">{model}</span>
      <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-2 font-semibold leading-relaxed">
        {desc}
      </p>
    </div>
  </div>
);

const Help = () => {
  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight uppercase">
          IoT Diagnostics & Specifications
        </h1>
        <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
          Detailed technical specifications, schematic layouts, and IoT hardware stacks
        </p>
      </div>

      {/* Hardware specs cards grid */}
      <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-100 dark:border-darkborder shadow-sm transition-colors">
        <h3 className="font-black text-sm text-gray-800 dark:text-white uppercase tracking-tight mb-4 pb-2 border-b border-gray-50 dark:border-darkborder/50 flex items-center gap-1.5">
          <MdMemory className="text-primary-500" size={20} />
          <span>Active Hardware Node Stacks</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <IoTComponentCard
            title="Core Processing Microchip"
            model="ESP-WROOM-32"
            desc="Dual-core Xtensa microchip with integrated WiFi and Bluetooth. Coordinates sensor telemetry packets and remote relay commands."
            icon={MdMemory}
          />
          <IoTComponentCard
            title="Electrical Sensor Node"
            model="PZEM-004T v3.0"
            desc="Multi-functional sensor logging RMS voltage, current draw, active load, energy consumed, and grid frequency levels."
            icon={MdFlashOn}
          />
          <IoTComponentCard
            title="Remote Switch Controller"
            model="5V SPDT Relay Module"
            desc="Operates load cutoffs via remote switch pulse. Features optocoupler isolation to prevent high-voltage back EMF."
            icon={MdInfoOutline}
          />
          <IoTComponentCard
            title="Node MCU Board"
            model="ESP8266 v3"
            desc="Auxiliary gateway interface acting as a backup router board, transmitting packet logs over MQTT channels."
            icon={MdRouter}
          />
        </div>
      </div>

      {/* FAQs & Future Scope */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* FAQs */}
        <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-150 dark:border-darkborder shadow-sm transition-colors">
          <h3 className="font-bold text-xs text-gray-800 dark:text-white uppercase tracking-tight mb-3 pb-2 border-b border-gray-50 dark:border-darkborder/50">
            Grid Administration FAQs
          </h3>
          <div className="space-y-4 text-xs font-semibold text-gray-600 dark:text-gray-400">
            <div>
              <span className="text-gray-800 dark:text-white block font-bold">How does the remote cutoff command execute?</span>
              <p className="text-gray-500 mt-1 leading-relaxed">
                When the Admin triggers disconnection, the client posts an instruction. The ESP32 microchip intercepts this message and toggles the GPIO pin to the Relay module, severing the phase line.
              </p>
            </div>
            <div className="border-t border-gray-100 dark:border-darkborder/50 pt-3">
              <span className="text-gray-800 dark:text-white block font-bold">What metrics determine theft risk?</span>
              <p className="text-gray-500 mt-1 leading-relaxed">
                Risk calculation is computed by comparing current loads to typical household patterns. A sudden 50%+ drop in active power without any change in voltage indicates a suspected bypass.
              </p>
            </div>
          </div>
        </div>

        {/* Future Scopes */}
        <div className="bg-white dark:bg-darkcard rounded-2xl p-5 border border-gray-150 dark:border-darkborder shadow-sm transition-colors flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-xs text-gray-800 dark:text-white uppercase tracking-tight mb-3 pb-2 border-b border-gray-50 dark:border-darkborder/50">
              Future Scope Roadmap
            </h3>
            <ul className="space-y-3 text-xs font-semibold text-gray-600 dark:text-gray-400 list-disc pl-5 leading-relaxed">
              <li>Deploy machine learning models on AWS servers to classify shunt line taps with 99% accuracy.</li>
              <li>Integrate SMS alerts using Twilio APIs for offline meter warnings.</li>
              <li>Design custom printed circuit boards (PCBs) to bundle the ESP32, Relay, and PZEM sensors in a secure container.</li>
            </ul>
          </div>
          <p className="text-[10px] text-gray-400 font-bold italic mt-4 text-center">
            PowerGuard IoT Platform Project Specifications Documentation 2026.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Help;
