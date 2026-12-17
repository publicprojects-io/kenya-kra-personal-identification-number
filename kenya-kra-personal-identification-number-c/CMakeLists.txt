# An alternative to the Makefile:
#   cmake -S . -B build/cmake && cmake --build build/cmake && ctest --test-dir build/cmake
cmake_minimum_required(VERSION 3.16)
project(kenya_kra_personal_identification_number LANGUAGES C)

set(CMAKE_C_STANDARD 11)
set(CMAKE_C_STANDARD_REQUIRED ON)
set(CMAKE_C_EXTENSIONS OFF)

add_library(kenya_kra_personal_identification_number STATIC src/kenya_kra_personal_identification_number.c)
target_include_directories(kenya_kra_personal_identification_number PUBLIC ${CMAKE_CURRENT_SOURCE_DIR}/include)
if(NOT MSVC)
  target_compile_options(kenya_kra_personal_identification_number PRIVATE -Wall -Wextra -Wpedantic -Werror -Wconversion -Wsign-conversion)
endif()

include(CTest)
if(BUILD_TESTING)
  add_executable(test_kenya_kra_personal_identification_number tests/test_kenya_kra_personal_identification_number.c)
  target_link_libraries(test_kenya_kra_personal_identification_number PRIVATE kenya_kra_personal_identification_number)
  if(NOT MSVC)
    target_compile_options(test_kenya_kra_personal_identification_number PRIVATE -Wall -Wextra -Wpedantic -Werror -Wconversion -Wsign-conversion)
  endif()
  add_test(NAME test_kenya_kra_personal_identification_number COMMAND test_kenya_kra_personal_identification_number)
endif()
