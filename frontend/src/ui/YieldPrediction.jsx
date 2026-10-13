import React, { useEffect, useState } from "react";
import { LineChart, Sparkles } from "lucide-react";
import axios from "axios";


export default function YieldPrediction() {

  // =====================================================
  // FORM STATE
  // =====================================================

  const [formData, setFormData] = useState({

    area: "",

    crop: "",

    year: new Date().getFullYear(),

    rainfall: "",

    temperature: "",

    pesticides: "",

  });


  // =====================================================
  // OPTIONS
  // =====================================================

  const [areas, setAreas] = useState([]);

  const [crops, setCrops] = useState([]);


  // =====================================================
  // RESULT / LOADING / ERROR
  // =====================================================

  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(false);

  const [loadingOptions, setLoadingOptions] =
    useState(true);

  const [error, setError] = useState("");


  // =====================================================
  // LOAD AREA + CROP OPTIONS
  // =====================================================

  useEffect(() => {

    async function fetchOptions() {

      try {

        setLoadingOptions(true);

        const response = await axios.get(
          "http://127.0.0.1:5000/yield/options"
        );


        const data = response.data;


        if (!data.success) {

          throw new Error(
            data.error ||
            "Unable to load crop options"
          );

        }


        setAreas(data.areas || []);

        setCrops(data.crops || []);


      } catch (err) {

        console.error(
          "Error loading yield options:",
          err
        );


        setError(
          err.response?.data?.error ||
          err.message ||
          "Unable to load areas and crops. Please make sure the backend is running."
        );


      } finally {

        setLoadingOptions(false);

      }

    }


    fetchOptions();

  }, []);


  // =====================================================
  // HANDLE FORM INPUT
  // =====================================================

  function handleChange(e) {

    const {
      name,
      value
    } = e.target;


    setFormData((previous) => ({

      ...previous,

      [name]: value,

    }));


    setError("");

    setResult(null);

  }


  // =====================================================
  // PREDICT YIELD
  // =====================================================

  async function handlePredict() {

    setError("");

    setResult(null);


    // ---------------------------------------------------
    // Validate fields
    // ---------------------------------------------------

    if (!formData.area) {

      setError("Please select an area.");

      return;

    }


    if (!formData.crop) {

      setError("Please select a crop.");

      return;

    }


    if (!formData.year) {

      setError("Please enter the year.");

      return;

    }


    if (!formData.rainfall) {

      setError(
        "Please enter the average rainfall."
      );

      return;

    }


    if (!formData.temperature) {

      setError(
        "Please enter the average temperature."
      );

      return;

    }


    if (!formData.pesticides) {

      setError(
        "Please enter the pesticide quantity."
      );

      return;

    }


    // ---------------------------------------------------
    // Start loading
    // ---------------------------------------------------

    setLoading(true);


    try {

      // -------------------------------------------------
      // Send request to Flask
      // -------------------------------------------------

      const response = await axios.post(

        "http://127.0.0.1:5000/yield/predict",

        {

          area: formData.area,

          item: formData.crop,

          year: Number(formData.year),

          average_rain_fall_mm_per_year:
            Number(formData.rainfall),

          avg_temp:
            Number(formData.temperature),

          pesticides_tonnes:
            Number(formData.pesticides),

        }

      );


      const data = response.data;


      // -------------------------------------------------
      // Check backend response
      // -------------------------------------------------

      if (!data.success) {

        throw new Error(
          data.error ||
          "Prediction failed"
        );

      }


      // -------------------------------------------------
      // Store result
      // -------------------------------------------------

      setResult(data);


      // -------------------------------------------------
      // Save prediction in localStorage
      // -------------------------------------------------

      const oldScans = JSON.parse(

        localStorage.getItem(
          "farmtool_scans"
        ) || "[]"

      );


      const newScan = {

        id:
          crypto?.randomUUID?.() ||
          `${Date.now()}`,

        type:
          "Yield Prediction",

        crop:
          formData.crop,

        result:
          `${Number(
            data.predicted_yield
          ).toFixed(2)} hg/ha`,

        confidence:
          "-",

        time:
          new Date().toISOString(),

      };


      localStorage.setItem(

        "farmtool_scans",

        JSON.stringify([
          newScan,
          ...oldScans
        ])

      );


    } catch (err) {

      console.error(
        "Yield prediction error:",
        err
      );


      setError(

        err.response?.data?.error ||

        err.message ||

        "Unable to get yield prediction. Please make sure the backend is running."

      );


    } finally {

      setLoading(false);

    }

  }


  // =====================================================
  // UI
  // =====================================================

  return (

    <div className="space-y-8">


      {/* =================================================
          INTRO CARD
      ================================================= */}

      <div
        className="
          rounded-[28px]
          border border-gray-200
          bg-white
          dark:border-white/10
          dark:bg-gray-950/60
          shadow-sm
          p-6 md:p-7
        "
      >

        <div className="flex items-start gap-4">


          {/* Icon */}

          <div
            className="
              h-12 w-12
              rounded-2xl
              bg-gradient-to-br
              from-indigo-500
              to-slate-700
              text-white
              flex
              items-center
              justify-center
              shadow
            "
          >

            <LineChart size={22} />

          </div>


          {/* Title */}

          <div className="min-w-0">

            <div
              className="
                font-extrabold
                text-lg
                text-gray-900
                dark:text-white
              "
            >
              Crop Yield Prediction
            </div>


            <div
              className="
                text-sm
                text-gray-600
                dark:text-gray-300
              "
            >
              Enter crop and environmental information
              to predict the expected crop yield.
            </div>


            {/* ML Badge */}

            <div
              className="
                mt-3
                inline-flex
                items-center
                gap-2
                rounded-full
                bg-emerald-50
                text-emerald-700
                border border-emerald-200
                px-3 py-1
                text-xs
                font-extrabold
                dark:bg-emerald-400/10
                dark:text-emerald-200
                dark:border-emerald-400/20
              "
            >

              <Sparkles size={14} />

              ML Powered

            </div>

          </div>

        </div>

      </div>


      {/* =================================================
          INPUT FORM
      ================================================= */}

      <div
        className="
          rounded-[28px]
          border border-gray-200
          bg-white
          dark:border-white/10
          dark:bg-gray-950/60
          shadow-sm
          overflow-hidden
        "
      >


        {/* Form Header */}

        <div
          className="
            px-6 md:px-7
            py-5
            border-b
            border-gray-100
            dark:border-white/10
          "
        >

          <div
            className="
              font-extrabold
              text-gray-900
              dark:text-white
            "
          >
            Enter Crop Information
          </div>


          <div
            className="
              text-sm
              text-gray-600
              dark:text-gray-300
            "
          >
            Provide the agricultural and environmental
            details required for prediction.
          </div>

        </div>


        {/* Form Body */}

        <div className="p-6 md:p-7">


          {loadingOptions ? (

            <div
              className="
                rounded-2xl
                border
                border-gray-200
                dark:border-white/10
                p-5
                text-center
                text-gray-600
                dark:text-gray-300
              "
            >
              Loading available areas and crops...
            </div>

          ) : (

            <div
              className="
                grid
                grid-cols-1
                md:grid-cols-2
                gap-6
              "
            >


              {/* =================================================
                  AREA
              ================================================= */}

              <div>

                <label
                  className="
                    block
                    font-extrabold
                    text-gray-900
                    dark:text-white
                    mb-2
                  "
                >
                  Area
                </label>


                <select

                  name="area"

                  value={formData.area}

                  onChange={handleChange}

                  className="
                    w-full
                    px-4 py-3
                    rounded-2xl
                    border
                    border-gray-200
                    bg-white
                    text-gray-900
                    dark:border-white/10
                    dark:bg-gray-900
                    dark:text-white
                    outline-none
                  "
                >

                  <option value="" className="bg-white text-gray-900 dark:bg-gray-900 dark:text-white">
                    Select Area
                  </option>


                  {areas.map((area) => (

                    <option
                      key={area}
                      value={area}
                      className="bg-white text-gray-900 dark:bg-gray-900 dark:text-white"
                    >
                      {area}
                    </option>

                  ))}

                </select>

              </div>


              {/* =================================================
                  CROP
              ================================================= */}

              <div>

                <label
                  className="
                    block
                    font-extrabold
                    text-gray-900
                    dark:text-white
                    mb-2
                  "
                >
                  Crop
                </label>


                <select

                  name="crop"

                  value={formData.crop}

                  onChange={handleChange}

                  className="
                    w-full
                    px-4 py-3
                    rounded-2xl
                    border
                    border-gray-200
                    bg-white
                    text-gray-900
                    dark:border-white/10
                    dark:bg-gray-900
                    dark:text-white
                    outline-none
                  "
                >

                  <option value="" className="bg-white text-gray-900 dark:bg-gray-900 dark:text-white">
                    Select Crop
                  </option>


                  {crops.map((crop) => (

                    <option
                      key={crop}
                      value={crop}
                      className="bg-white text-gray-900 dark:bg-gray-900 dark:text-white"
                    >
                      {crop}
                    </option>

                  ))}

                </select>

              </div>


              {/* =================================================
                  YEAR
              ================================================= */}

              <div>

                <label
                  className="
                    block
                    font-extrabold
                    text-gray-900
                    dark:text-white
                    mb-2
                  "
                >
                  Year
                </label>


                <input

                  type="number"

                  name="year"

                  value={formData.year}

                  onChange={handleChange}

                  className="
                    w-full
                    px-4 py-3
                    rounded-2xl
                    border
                    border-gray-200
                    bg-white
                    dark:border-white/10
                    dark:bg-white/5
                    dark:text-white
                    outline-none
                  "
                />

              </div>


              {/* =================================================
                  RAINFALL
              ================================================= */}

              <div>

                <label
                  className="
                    block
                    font-extrabold
                    text-gray-900
                    dark:text-white
                    mb-2
                  "
                >
                  Average Rainfall (mm/year)
                </label>


                <input

                  type="number"

                  step="any"

                  name="rainfall"

                  value={formData.rainfall}

                  onChange={handleChange}

                  placeholder="Enter average rainfall"

                  className="
                    w-full
                    px-4 py-3
                    rounded-2xl
                    border
                    border-gray-200
                    bg-white
                    dark:border-white/10
                    dark:bg-white/5
                    dark:text-white
                    outline-none
                  "
                />

              </div>


              {/* =================================================
                  TEMPERATURE
              ================================================= */}

              <div>

                <label
                  className="
                    block
                    font-extrabold
                    text-gray-900
                    dark:text-white
                    mb-2
                  "
                >
                  Average Temperature (°C)
                </label>


                <input

                  type="number"

                  step="any"

                  name="temperature"

                  value={formData.temperature}

                  onChange={handleChange}

                  placeholder="Enter average temperature"

                  className="
                    w-full
                    px-4 py-3
                    rounded-2xl
                    border
                    border-gray-200
                    bg-white
                    dark:border-white/10
                    dark:bg-white/5
                    dark:text-white
                    outline-none
                  "
                />

              </div>


              {/* =================================================
                  PESTICIDES
              ================================================= */}

              <div>

                <label
                  className="
                    block
                    font-extrabold
                    text-gray-900
                    dark:text-white
                    mb-2
                  "
                >
                  Pesticides (tonnes)
                </label>


                <input

                  type="number"

                  step="any"

                  name="pesticides"

                  value={formData.pesticides}

                  onChange={handleChange}

                  placeholder="Enter pesticide quantity"

                  className="
                    w-full
                    px-4 py-3
                    rounded-2xl
                    border
                    border-gray-200
                    bg-white
                    dark:border-white/10
                    dark:bg-white/5
                    dark:text-white
                    outline-none
                  "
                />

              </div>


            </div>

          )}


          {/* =================================================
              ERROR
          ================================================= */}
          {/*
          {error && (

            <div
              className="
                mt-6
                rounded-2xl
                border
                border-red-200
                bg-red-50
                text-red-700
                px-4 py-3
                dark:bg-red-400/10
                dark:border-red-400/20
                dark:text-red-200
              "
            >
              {error}
            </div>

          )}*/}


          {/* =================================================
              PREDICT BUTTON
          ================================================= */}

          <div className="mt-7 flex justify-end">

            <button

              disabled={
                loading ||
                loadingOptions
              }

              onClick={handlePredict}

              className={`
                px-8 py-3
                rounded-2xl
                font-extrabold
                text-white
                transition
                shadow

                ${
                  loading ||
                  loadingOptions

                    ? "bg-gray-300 dark:bg-white/10 cursor-not-allowed"

                    : "bg-gradient-to-r from-emerald-500 to-cyan-500 hover:opacity-95"
                }
              `}
            >

              {loading
                ? "Predicting..."
                : "Predict Yield"}

            </button>

          </div>


        </div>

      </div>


      {/* =================================================
          RESULT
      ================================================= */}

      {result && (

        <div
          className="
            rounded-[28px]
            border
            border-gray-200
            bg-white
            dark:border-white/10
            dark:bg-gray-950/60
            shadow-sm
            p-6 md:p-7
          "
        >


          <div
            className="
              text-sm
              font-bold
              text-gray-600
              dark:text-gray-300
            "
          >
            Prediction Result
          </div>


          {/* Crop */}

          <div className="mt-3">

            <div
              className="
                text-sm
                text-gray-600
                dark:text-gray-300
              "
            >
              Crop
            </div>


            <div
              className="
                text-lg
                font-black
                text-gray-900
                dark:text-white
              "
            >
              {result.crop}
            </div>

          </div>


          {/* Area */}

          <div className="mt-3">

            <div
              className="
                text-sm
                text-gray-600
                dark:text-gray-300
              "
            >
              Area
            </div>


            <div
              className="
                text-lg
                font-black
                text-gray-900
                dark:text-white
              "
            >
              {result.area}
            </div>

          </div>


          {/* Prediction */}

          <div
            className="
              mt-6
              rounded-3xl
              border
              border-emerald-200
              bg-emerald-50
              dark:bg-emerald-400/10
              dark:border-emerald-400/20
              p-6
            "
          >

            <div
              className="
                text-sm
                font-extrabold
                text-emerald-700
                dark:text-emerald-200
              "
            >
              Predicted Yield
            </div>


            <div
              className="
                mt-2
                text-3xl
                font-black
                text-emerald-800
                dark:text-emerald-100
              "
            >

              {Number(
                result.predicted_yield
              ).toFixed(2)}

              {" "}

              {result.unit || "hg/ha"}

            </div>

          </div>


        </div>

      )}

    </div>

  );

}

