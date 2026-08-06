import { useState, useCallback, useEffect } from "react";
import { BrowserRouter, Routes, Route, useNavigate, useParams, useLocation } from "react-router-dom";
import { TooltipProvider } from "@/components/ui/tooltip";
import type { UnifiedMedia } from "@/types/show";
import { Header } from "@/components/header";
import { getShowFullDetails, getMostPopularShowId } from "@/services/tmdb";
import { SearchInput } from "@/components/search-input";
import { HeatMap } from "@/components/heat-map";
import { Legend } from "@/components/legend";
import { ShowHeader } from "@/components/show-header";
import { ShowDetails } from "@/components/show-details";
import { RatingsSection } from "@/components/ratings-section";
import { ShowPoster } from "@/components/show-poster";
import { FlipSwitch } from "@/components/flip-switch";

function AppContent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<UnifiedMedia | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [prevId, setPrevId] = useState(id);

  // Reset selected media when the route id changes.
  // This follows React's recommended pattern of adjusting state during
  // rendering instead of synchronously in an effect, which avoids
  // cascading renders.
  if (prevId !== id) {
    setPrevId(id);
    setSelectedMedia(null);
  }

  useEffect(() => {
    if (id) {
      return;
    }

    let isMounted = true;
    const loadMostPopular = async () => {
      setIsLoading(true);
      setErrorMessage(null);
      try {
        const popularId = await getMostPopularShowId();
        if (!isMounted) return;
        if (popularId) {
          navigate(`/tv/${popularId}`);
        } else {
          setIsLoading(false);
        }
      } catch (error) {
        if (isMounted) {
          console.error("Error fetching most popular show:", error);
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "Failed to load the most popular show.",
          );
          setIsLoading(false);
        }
      }
    };
    loadMostPopular();
    return () => { isMounted = false; };
  }, [id, navigate]);

  useEffect(() => {
    if (!id) {
      return;
    }

    let isMounted = true;
    const fetchMedia = async () => {
      setIsLoading(true);
      setErrorMessage(null);
      try {
        const tvData = await getShowFullDetails(Number(id));
        const firstAirDate = location.state?.firstAirDate;
        const data: UnifiedMedia = {
          ...tvData,
          first_air_date: tvData.first_air_date ?? firstAirDate,
        };
        if (isMounted) {
          setSelectedMedia(data);
          setIsLoading(false);
        }

      } catch (error) {
        if (isMounted) {
          setSelectedMedia(null);
          console.error("Error fetching media details:", error);
          setErrorMessage(
            error instanceof Error ? error.message : "Failed to load details.",
          );
          setIsLoading(false);
        }
      }
    };
    fetchMedia();
    return () => { isMounted = false; };
  }, [id, location.state?.firstAirDate]);

  const handleMediaSelect = useCallback(
    async (newId: string, _newType?: string, firstAirDate?: string) => {
      navigate(`/tv/${newId}`, { state: { firstAirDate } });
    },
    [navigate]
  );

  const showDiscovery = !id && !isLoading;

  return (
    <TooltipProvider delayDuration={0}>
      <div className="min-h-screen flex flex-col bg-white text-black">
        <div className="flex flex-col grow mx-auto container px-2 sm:px-4 py-6 space-y-6">
          <Header />

          <div className="w-full max-w-5xl mx-auto flex flex-col gap-8 px-2">
            {showDiscovery ? (
              <div className="flex flex-col gap-8 w-full">
                <SearchInput
                  onSelectMedia={handleMediaSelect}
                  onSearchStart={() => {
                    setErrorMessage(null);
                  }}
                  onError={setErrorMessage}
                />
                {errorMessage && (
                  <div className="w-full max-w-2xl mx-auto text-sm text-red-600">
                    {errorMessage}
                  </div>
                )}
              </div>
            ) : (
              <>

                <SearchInput
                  onSelectMedia={handleMediaSelect}
                  onSearchStart={() => {
                    setErrorMessage(null);
                  }}
                  onError={setErrorMessage}
                />
                {/* Hero Section: Poster + Info + Ratings */}
                <div className="flex flex-row gap-4 sm:gap-6 w-full">
                  {/* Poster */}
                  <div className="w-24 sm:w-32 lg:w-48 shrink-0">
                    {isLoading ? (
                      <div className="w-full aspect-2/3 bg-gray-200 animate-pulse rounded-lg shadow-lg" />
                    ) : (
                      selectedMedia &&
                      !errorMessage && <ShowPoster show={selectedMedia} />
                    )}
                  </div>

                  {/* Info + Ratings */}
                  <div className="flex flex-col gap-4 min-w-0 flex-1">
                    {isLoading ? (
                      <div className="space-y-2">
                        <div className="h-6 bg-gray-200 animate-pulse rounded w-3/4" />
                        <div className="h-4 bg-gray-100 animate-pulse rounded w-1/2" />
                        <div className="h-4 bg-gray-100 animate-pulse rounded w-2/3" />
                      </div>
                    ) : (
                      selectedMedia && !errorMessage && (
                        <>
                          <ShowHeader show={selectedMedia} />
                          <ShowDetails show={selectedMedia} />
                          <RatingsSection show={selectedMedia} />
                        </>
                      )
                    )}
                  </div>
                </div>

                {/* Error Message */}
                {errorMessage && (
                  <div className="w-full max-w-2xl text-sm text-red-600">
                    {errorMessage}
                  </div>
                )}

                {/* Legend + FlipSwitch */}
                <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                  {selectedMedia && (
                    <Legend />
                  )}
                  {selectedMedia && (
                    <FlipSwitch
                      isFlipped={isFlipped}
                      onFlipChange={setIsFlipped}
                    />
                  )}
                </div>

                {/* Content Area: Heat Map */}
                <div className="w-full overflow-x-auto">
                  {selectedMedia ? (
                    <HeatMap
                      errorMessage={errorMessage}
                      isLoading={isLoading}
                      selectedShow={selectedMedia}
                      isFlipped={isFlipped}
                    />
                  ) : (
                    <div className="text-center py-10">
                      {errorMessage ? (
                        <div className="text-red-600">{errorMessage}</div>
                      ) : isLoading ? (
                        <div>Loading...</div>
                      ) : (
                        <div>No show selected, or no ratings available. Please search for a TV show.</div>
                      )}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppContent />} />
        <Route path="/tv/:id" element={<AppContent />} />
      </Routes>
    </BrowserRouter>
  );
}