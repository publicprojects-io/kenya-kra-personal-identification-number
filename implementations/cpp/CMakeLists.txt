cmake_minimum_required(VERSION 3.16)

project(kenya_kra_personal_identification_number
  VERSION 0.1.0
  DESCRIPTION "Validate the KRA Personal Identification Number (PIN) of Kenya"
  HOMEPAGE_URL "https://github.com/publicprojects-io/kenya-kra-personal-identification-number/tree/main/implementations/cpp"
  LANGUAGES CXX)

include(GNUInstallDirs)

# The header-only library: link publicprojects::kenya_kra_personal_identification_number to get the include path and C++17.
add_library(kenya_kra_personal_identification_number INTERFACE)
add_library(publicprojects::kenya_kra_personal_identification_number ALIAS kenya_kra_personal_identification_number)
target_include_directories(kenya_kra_personal_identification_number INTERFACE
  $<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}/include>
  $<INSTALL_INTERFACE:${CMAKE_INSTALL_INCLUDEDIR}>)
target_compile_features(kenya_kra_personal_identification_number INTERFACE cxx_std_17)

# cmake --install puts the header and a package configuration in place, so that
# find_package(kenya_kra_personal_identification_number CONFIG REQUIRED) provides publicprojects::kenya_kra_personal_identification_number.
install(TARGETS kenya_kra_personal_identification_number EXPORT kenya_kra_personal_identification_number-targets)
install(DIRECTORY include/ DESTINATION ${CMAKE_INSTALL_INCLUDEDIR})
install(EXPORT kenya_kra_personal_identification_number-targets
  FILE kenya_kra_personal_identification_numberConfig.cmake
  NAMESPACE publicprojects::
  DESTINATION ${CMAKE_INSTALL_LIBDIR}/cmake/kenya_kra_personal_identification_number)

# The tests build only when this is the top-level project, not when it is fetched by another.
if(CMAKE_SOURCE_DIR STREQUAL CMAKE_CURRENT_SOURCE_DIR)
  option(BUILD_TESTING "Build the tests" ON)
  if(BUILD_TESTING)
    enable_testing()
    add_executable(test_kenya_kra_personal_identification_number tests/test_kenya_kra_personal_identification_number.cpp tests/second_unit.cpp)
    target_link_libraries(test_kenya_kra_personal_identification_number PRIVATE publicprojects::kenya_kra_personal_identification_number)
    set_target_properties(test_kenya_kra_personal_identification_number PROPERTIES CXX_EXTENSIONS OFF)
    if(MSVC)
      target_compile_options(test_kenya_kra_personal_identification_number PRIVATE /W4 /WX /utf-8)
    else()
      target_compile_options(test_kenya_kra_personal_identification_number PRIVATE -Wall -Wextra -Wpedantic -Werror -Wconversion -Wsign-conversion -Wshadow)
    endif()
    add_test(NAME test_kenya_kra_personal_identification_number COMMAND test_kenya_kra_personal_identification_number)
  endif()
endif()
